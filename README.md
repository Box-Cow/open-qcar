# open-qcar

Drive your **QCAR** Bluetooth car from a web browser: no app, no install, no account.

QCAR is the Bluetooth remote-control battery pack used by the BB Racers / Shell Motorsport collection die-cast cars
(it shows up as `QCAR-XXXXXX` when you scan for Bluetooth devices).

**▶ Open the app: https://box-cow.github.io/open-qcar/**

> Unofficial hobby project. Not affiliated with, endorsed by or connected to Shell, BrandBase or Bburago.
> Use at your own risk.

## What you get

- **Two themes**: *Pit Lane* (F1 telemetry) and *Cockpit* (steering wheel, dials and pedals). Switch with the Theme button.
- **Variable speed**: the car accepts any power level from about 10 to 100, not just the official app's normal and turbo.
  Chill / Normal / Turbo presets, plus a *Dynamic* mode with one 0 to 100 setting.
- **Steering modes**: *Lock* (full lock), *Incremental* (eases in from 50% to full lock while held) and *Slider*
  (drag for partial steering). Partial steering works by pulsing the steering motor, which only has on and off.
- **Tricks**: U-turn left and right, J-turn, with tunable timings.
- **Inputs**: touch, mouse, keyboard and game controller, all at once.
- **Battery level**, lights, and a **debug mode** for sending exact values, sweeping speeds and testing raw frames.

## Requirements

| Device | Browser |
|---|---|
| Android | Chrome, Edge |
| Windows, macOS, ChromeOS, Linux | Chrome, Edge |
| iPhone / iPad | [Bluefy](https://apps.apple.com/app/bluefy-web-ble-browser/id1492822055). Apple's browsers have no Web Bluetooth. |

Firefox and Safari don't support Web Bluetooth.

## How to drive

1. Switch the battery pack on. **Close the official app**: the pack accepts one connection at a time.
2. Open the app, press **Connect**, pick `QCAR-…`.
3. Drive.

| | Keyboard | Controller | Screen |
|---|---|---|---|
| Drive | `W A S D` / arrows, `Shift` = turbo | RT throttle, LT reverse (analog), D-pad | throttle bar / pedals |
| Steer | `A D` / arrows, `T` = steering mode | left stick (analog) | buttons, slider or wheel |
| Power | `-` `=` adjust Dynamic | LB / RB | Chill / Normal / Turbo / Dynamic |
| Lights | `L` | A | Lights |
| Tricks | `U` `I` U-turns, `J` J-turn | X U-turn, Y J-turn | trick buttons |
| **Stop** | `Space` / `Esc` | B | STOP |

The car also stops when you switch tabs or the page loses Bluetooth.

## Run it locally

Web Bluetooth needs a secure origin, and `localhost` counts:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
# open http://localhost:8765 in Chrome
```

## Protocol and tools

- [`docs/PROTOCOL.md`](docs/PROTOCOL.md): the BLE protocol, including variable speed and pulsed steering.
- [`tools/probe.py`](tools/probe.py): Python (bleak) tool to scan, inspect, flash lights and run speed sweeps.

Themes live in [`themes/`](themes): each is one file with `{ id, css, html, mount?, update }`, and the controls are wired
up by `data-*` attributes, so a new look is one new file.

## Credits

Built on earlier community reverse engineering:

- [scrool's gist](https://gist.github.com/scrool/e79d6a4cb50c26499746f4fe473b3768) and
  [pcostesi's gist](https://gist.github.com/pcostesi/8e7ec0b02c24c963ae5de844e56da02a): protocol, AES key and hardware notes
- [tmk907/RacingCarsController](https://github.com/tmk907/RacingCarsController): control-frame layout
- [jenkings/BLE-RC-Car-ESP32](https://github.com/jenkings/BLE-RC-Car-ESP32): ESP32 controller and idle frame

## License

MIT
