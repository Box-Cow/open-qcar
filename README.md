# open-qcar

Drive your **QCAR** Bluetooth car from a web browser: no app, no install, no account.

QCAR is the Bluetooth remote-control battery pack used by the BB Racers / Shell Motorsport collection die-cast cars
(it shows up as `QCAR-XXXXXX` when you scan for Bluetooth devices).

**▶ Open the app: https://box-cow.github.io/open-qcar/**

> Unofficial hobby project. Not affiliated with, endorsed by or connected to Shell, BrandBase or Bburago.
> Use at your own risk.

## What you get

- **Two themes**: *Pit Lane* (F1 telemetry) and *Cockpit* (steering wheel, dials and pedals). Switch in Settings.
- **Variable speed**: the car accepts any power level from about 10 to 100, not just the official app's normal and turbo.
  Chill / Normal / Turbo presets, plus a *Dynamic* mode with one 0 to 100 setting.
- **Steering modes**: *Lock* (full lock), *Incremental* (eases in from 50% to full lock while held), *Slider*
  (drag for partial steering) and *Tilt* (turn your phone like a steering wheel). Pick the mode in Settings, or press
  `T` to cycle. Partial steering works by pulsing the steering motor, which only has on and off.
- **One-finger stick**: the *Stick* layout swaps the wheel and pedals for one joystick: up and down for throttle, sideways to steer.
- **Tricks**: U-turns, J-turn, donut, figure 8, slalom and launch. Each trick has an on/off switch in Settings:
  U-turns, J-turn and donut are on by default; figure 8, slalom and launch start off. A switched-off trick's buttons
  and its keyboard or controller shortcuts do nothing.
- **Disco**: flashes the lights at random, while you drive or on its own.
- **Vibration** on Android phones and rumble on game controllers: power changes (one, two or three pulses for Chill,
  Normal, Turbo), throttle steps, gear changes, full lock, tricks, lights, connect and drop-outs, STOP and low battery.
- **Settings**: every timing and limit on bounded sliders with sensible defaults, saved in the browser.
- **Connection**: disconnect, reconnect to the same car without the picker, pair a different car, and automatic reconnect
  when the car drops out.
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
| Steer | `A D` / arrows, `T` = steering mode | left stick (analog) | buttons, slider, wheel or tilt (mode in Settings) |
| Power | `-` `=` adjust Dynamic | LB / RB | Chill / Normal / Turbo / Dynamic |
| Lights | `L` | A | Lights |
| Disco | `X` | Start | Disco |
| Fullscreen | `F` | | ⛶ / FULL (phones also lock to landscape; turn off in Settings) |
| Tricks | `U` `I` U-turns, `J` J-turn, `O` donut, `K` figure 8, `N` slalom, `P` launch | X U-turn, Y J-turn, Back figure 8, L3 donut, R3 launch | trick buttons (switched-on ones only) |
| **Stop** | `Space` / `Esc` | B | STOP |

The car also stops when you switch tabs or the page loses Bluetooth.

Tilt steering zeroes at the angle you hold the phone when you pick *Tilt*; press *Centre tilt* to reset it. If tilting
right steers left on your phone, turn on *Invert tilt* in Settings.

## Run it locally

Web Bluetooth needs a secure origin, and `localhost` counts:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
# open http://localhost:8765 in Chrome
```

## Protocol and tools

- [`docs/PROTOCOL.md`](docs/PROTOCOL.md): the BLE protocol, including variable speed and pulsed steering.
- [`tools/probe.py`](tools/probe.py): Python (bleak) tool to scan, inspect, flash lights and run speed sweeps.
- [`tools/grid-themes.html`](tools/grid-themes.html)`?theme=pitlane`: renders a theme at desktop and phone sizes side by side.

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
