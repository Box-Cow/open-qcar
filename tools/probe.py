"""Probe and test tool for QCAR BLE battery packs (BB Racers / Shell Motorsport collection).

    .venv/bin/python probe.py scan            # list nearby BLE devices, flag QCAR-/SL- cars
    .venv/bin/python probe.py inspect [secs]  # connect to the car, dump GATT, read battery, listen
    .venv/bin/python probe.py flash [NAME]    # flash the lights (no movement)
    .venv/bin/python probe.py speedtest [NAME] # forward, speed byte 10..100: LIFT THE WHEELS FIRST

scan and inspect never write to the control characteristic. NAME defaults to the first QCAR- pack found.
Needs: pip install bleak cryptography
"""
import asyncio
import sys

from bleak import BleakClient, BleakScanner
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes

KEY = bytes.fromhex("34522a5b7a6e492c08090a9d8d2a23f8")  # published BrandBase AES-128-ECB key
BATTERY_NOTIFY = "d44bc439-abfd-45a2-b575-925416129601"
STD_BATTERY = "00002a19-0000-1000-8000-00805f9b34fb"


def decrypt(data: bytes) -> bytes:
    d = Cipher(algorithms.AES(KEY), modes.ECB()).decryptor()
    return d.update(data) + d.finalize()


def is_car(name: str | None) -> bool:
    return bool(name) and (name.startswith("QCAR") or name.startswith("SL-"))


async def scan(timeout=10.0):
    found = await BleakScanner.discover(timeout=timeout, return_adv=True)
    cars = []
    for addr, (dev, adv) in sorted(found.items(), key=lambda kv: -(kv[1][1].rssi or -999)):
        name = adv.local_name or dev.name
        flag = "  <== CAR" if is_car(name) else ""
        if flag or name:
            print(f"{adv.rssi:>4} dBm  {name!s:24} {addr}{flag}")
            if flag:
                print(f"         services={adv.service_uuids} mfr={ {k: v.hex() for k, v in adv.manufacturer_data.items()} }")
                cars.append(dev)
    print(f"\n{len(found)} devices seen, {len(cars)} car(s)")
    return cars


async def inspect(listen=70):
    cars = await scan()
    if not cars:
        print("No car found. Is the battery switched on (LED lit) and not connected to the phone app?")
        return
    dev = cars[0]
    print(f"\nConnecting to {dev.name} ...")
    async with BleakClient(dev) as client:
        for svc in client.services:
            print(f"service {svc.uuid}")
            for ch in svc.characteristics:
                line = f"  char {ch.uuid} [{','.join(ch.properties)}]"
                if "read" in ch.properties:
                    try:
                        val = await client.read_gatt_char(ch)
                        line += f" = {val.hex(' ')} {bytes(val)!r}"
                    except Exception as e:  # noqa: BLE001
                        line += f" (read failed: {e})"
                print(line)

        def on_notify(ch, data: bytearray):
            raw = bytes(data)
            msg = f"notify {ch.uuid}: {raw.hex(' ')}"
            if len(raw) == 16:
                p = decrypt(raw)
                msg += f"\n   decrypted: {p.hex(' ')} {p!r}"
                if p[1:4] == b"VBT":
                    msg += f"\n   BATTERY: {p[4]}%"
            print(msg, flush=True)

        subscribed = []
        for svc in client.services:
            for ch in svc.characteristics:
                if "notify" in ch.properties or "indicate" in ch.properties:
                    try:
                        await client.start_notify(ch, on_notify)
                        subscribed.append(ch.uuid)
                    except Exception as e:  # noqa: BLE001
                        print(f"notify {ch.uuid} failed: {e}")
        print(f"\nListening {listen}s on {subscribed} (battery report comes ~every 60s) ...", flush=True)
        await asyncio.sleep(listen)


CONTROL = "d44bc439-abfd-45a2-b575-925416129600"


def ctl_frame(fwd=0, back=0, left=0, right=0, lights_on=False, turbo=False, speed=None) -> bytes:
    """Clear-text layout per tmk907 BrandbaseCar: 00 'CTL' fwd back left right lights(0=on) speed, padded to 16."""
    p = bytes([0, 0x43, 0x54, 0x4C, fwd, back, left, right, 0 if lights_on else 1, speed if speed is not None else (0x64 if turbo else 0x50)])
    p = p.ljust(16, b"\x00")
    e = Cipher(algorithms.AES(KEY), modes.ECB()).encryptor()
    return e.update(p) + e.finalize()


async def flash(name_prefix="QCAR-", cycles=6, half_period=0.5, interval=0.05):
    dev = await BleakScanner.find_device_by_filter(lambda d, a: (a.local_name or d.name or "").startswith(name_prefix), timeout=15)
    if not dev:
        print(f"{name_prefix} not found")
        return
    print(f"Connected target {dev.name}; flashing lights {cycles}x (no movement bytes set)")
    async with BleakClient(dev) as client:
        on, off = ctl_frame(lights_on=True), ctl_frame(lights_on=False)
        for i in range(cycles * 2):
            frame = on if i % 2 == 0 else off
            for _ in range(int(half_period / interval)):
                await client.write_gatt_char(CONTROL, frame, response=False)
                await asyncio.sleep(interval)
        for _ in range(10):  # settle with lights off
            await client.write_gatt_char(CONTROL, off, response=False)
            await asyncio.sleep(interval)
    print("done")


async def speedtest(name_prefix="QCAR-", steps=range(10, 101, 10), hold=2.0, interval=0.05):
    """Forward with the speed byte stepped up. WHEELS OFF THE GROUND."""
    dev = await BleakScanner.find_device_by_filter(lambda d, a: (a.local_name or d.name or "").startswith(name_prefix), timeout=15)
    if not dev:
        print(f"{name_prefix} not found")
        return
    async with BleakClient(dev) as client:
        stop = ctl_frame()
        try:
            for sp in steps:
                print(f"speed byte {sp:3d} (0x{sp:02x})", flush=True)
                frame = ctl_frame(fwd=1, speed=sp)
                for _ in range(int(hold / interval)):
                    await client.write_gatt_char(CONTROL, frame, response=False)
                    await asyncio.sleep(interval)
        finally:
            for _ in range(20):
                await client.write_gatt_char(CONTROL, stop, response=False)
                await asyncio.sleep(interval)
            print("stopped", flush=True)


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "scan"
    if cmd == "scan":
        asyncio.run(scan())
    elif cmd == "flash":
        asyncio.run(flash(*(sys.argv[2:3] or ["QCAR-"])))
    elif cmd == "speedtest":
        asyncio.run(speedtest(*(sys.argv[2:3] or ["QCAR-"])))
    else:
        asyncio.run(inspect(int(sys.argv[2]) if len(sys.argv) > 2 else 70))
