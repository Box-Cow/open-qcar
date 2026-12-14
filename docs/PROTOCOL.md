# QCAR BLE protocol

Confirmed on a micro-USB QCAR pack (BrandBase "Bluetooth Remote Control Battery", 3.7 V 86 mAh) in December 2026.
The protocol itself was first documented by [scrool](https://gist.github.com/scrool/e79d6a4cb50c26499746f4fe473b3768)
and [pcostesi](https://gist.github.com/pcostesi/8e7ec0b02c24c963ae5de844e56da02a).

## Advertising

- Name `QCAR-XXXXXX`, where the suffix is the last 3 bytes of the MAC in hex.
- Service UUID `0000fff0-0000-1000-8000-00805f9b34fb`.
- Manufacturer data: company `0x5452`, payload `003c`.

## GATT

| UUID | Properties | Use |
|---|---|---|
| `d44bc439-abfd-45a2-b575-925416129600` | write, write without response | control frames |
| `d44bc439-abfd-45a2-b575-925416129601` | notify | battery reports |
| `d44bc439-abfd-45a2-b575-92541612960a` | write | unknown |
| `d44bc439-abfd-45a2-b575-92541612960b` | write | unknown |
| service `fd00`: `fd01` (write), `fd02` (notify, write) | | unknown, possibly vendor OTA. Don't write blindly. |

No Device Information service. The pack has no way to know which car body it's in.

## Encryption

Every frame is 16 bytes, encrypted with **AES-128-ECB** using the fixed key `34522a5b7a6e492c08090a9d8d2a23f8`.

## Control frame (clear text)

```
byte  0     1   2   3   4    5     6     7      8       9      10..15
      00   'C' 'T' 'L'  fwd  back  left  right  lights  speed  00
```

- `fwd`, `back`, `left`, `right`: `0` or `1`.
- `lights`: `0` = **on**, `1` = off.
- `speed`: the motor power. The official app sends only `0x50` (80) and `0x64` (100), but **any value works**.
  Sweeping 10 to 100 ramps the motor smoothly; below about 10 the wheels don't turn. Values above 100 are untested.
- Send continuously, about every 50 ms. The official app sends about every 10 ms.

### Partial steering

Steering is a DC motor driven fully one way or the other, not a servo. Gentler turns work by **pulsing** the left or
right bit (a duty cycle over about a 200 ms period). Below about 50% duty there's little effect. open-qcar maps analog
input onto 50 to 100% duty.

## Battery notification (clear text)

```
byte  0    1   2   3   4     5..15
      seq 'V' 'B' 'T'  pct   00
```

Sent about every 60 s after subscribing. `seq` counts up from 1.

## Other packs

The newer Ferrari "Racing Legends" cars (`SL-…` names) use a different, unencrypted 8-byte protocol on `fff1`. See
[ShellRacingRemote](https://github.com/mesailde/ShellRacingRemote). open-qcar doesn't support those yet.
