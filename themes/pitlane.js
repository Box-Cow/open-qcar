// Theme A · Pit Lane: F1 telemetry look. Hooks (data-*) are bound generically by index.html.
const css = `
.t-pitlane { --bg:#08090a; --fg:#f2f3f5; --dim:#7d828a; --line:#24272c; --y:#ffd500; --r:#e10600; --g:#00d26a; --b:#2f80ff;
  --cond:"DIN Condensed","Avenir Next Condensed","Arial Narrow",sans-serif;
  height:100dvh; color:var(--fg); font:14px/1.3 "Avenir Next",system-ui,sans-serif; user-select:none; -webkit-user-select:none;
  background:var(--bg) repeating-linear-gradient(45deg, rgba(255,255,255,.018) 0 2px, transparent 2px 6px);
  display:grid; grid-template-rows:auto auto 1fr auto; overflow:hidden; position:relative; }
.t-pitlane button { font:inherit; color:inherit; background:none; border:0; padding:0; border-radius:0; cursor:pointer; touch-action:none; }
.t-pitlane .rev { display:flex; gap:clamp(3px,.6vw,8px); justify-content:center; padding:10px 0 4px; }
.t-pitlane .rev i { width:clamp(12px,2.2vw,26px); height:clamp(6px,1vw,10px); border-radius:2px; background:#1a1c20; transition:background .06s; }
.t-pitlane .rev i.g { background:var(--g); box-shadow:0 0 10px var(--g); } .t-pitlane .rev i.r { background:var(--r); box-shadow:0 0 10px var(--r); } .t-pitlane .rev i.b { background:var(--b); box-shadow:0 0 10px var(--b); }
.t-pitlane .top { display:flex; align-items:center; gap:clamp(8px,1.4vw,18px); padding:6px clamp(12px,2.4vw,28px); font-family:var(--cond); letter-spacing:.08em; text-transform:uppercase; font-size:clamp(12px,1.3vw,15px); color:var(--dim); flex-wrap:wrap; }
.t-pitlane .logo { color:var(--fg); font-size:clamp(18px,2vw,24px); font-style:italic; letter-spacing:.04em; }
.t-pitlane .logo b { color:var(--y); }
.t-pitlane .tag { display:flex; align-items:center; gap:6px; } .t-pitlane .tag b { color:var(--fg); font-weight:400; }
.t-pitlane .led { width:7px; height:7px; border-radius:50%; background:#3a3e45; }
.t-pitlane.is-connected .led { background:var(--g); box-shadow:0 0 8px var(--g); }
.t-pitlane .sp { flex:1; }
.t-pitlane .flat { color:var(--fg); background:#15171a; border:1px solid var(--line); padding:6px 12px; transform:skewX(-12deg); text-transform:uppercase; letter-spacing:.08em; font-family:var(--cond); }
.t-pitlane .flat > span { display:inline-block; transform:skewX(12deg); }
.t-pitlane .flat.on { background:var(--y); color:#000; border-color:var(--y); }
.t-pitlane .flat.go { background:var(--g); color:#000; border-color:var(--g); }
.t-pitlane .stage { position:relative; display:grid; grid-template-columns:1fr minmax(260px,1.4fr) 1fr; grid-template-areas:"steer hud thr"; align-items:center; padding:0 clamp(12px,3vw,40px); gap:2vw; min-height:0; overflow:hidden; }
.t-pitlane .hud { grid-area:hud; text-align:center; display:flex; flex-direction:column; align-items:center; gap:clamp(6px,1.4vh,14px); }
/* the speed digits' size lives on .speedrow: .speed inherits it and the gear box is sized in em, so all three scale together */
.t-pitlane .speedrow { position:relative; display:flex; justify-content:center; font-size:clamp(84px,min(16vw,26vh),210px); }
.t-pitlane .speed { font-family:var(--cond); font-style:italic; line-height:1; letter-spacing:-.02em; text-align:center; font-variant-numeric:tabular-nums; position:relative; left:-.1em; } /* line-height:1 so the box contains the glyph - .8 let it overflow and hid the clipping from the data-fit check */
.t-pitlane .gear { font-family:var(--cond); font-size:clamp(15px,.26em,52px); width:1.5em; height:1.5em; display:grid; place-items:center; border:2px solid var(--dim); color:var(--dim); position:absolute; left:100%; bottom:.3em; margin-left:0; }
.t-pitlane .gear.D { border-color:var(--g); color:var(--g); } .t-pitlane .gear.R { border-color:var(--r); color:var(--r); } .t-pitlane .gear.T { border-color:var(--y); color:var(--y); }
.t-pitlane .unit { font-family:var(--cond); letter-spacing:.3em; color:var(--dim); font-size:12px; }
.t-pitlane .bars { width:min(100%,420px); display:grid; gap:8px; font-family:var(--cond); letter-spacing:.12em; font-size:12px; color:var(--dim); }
.t-pitlane .bar { display:grid; grid-template-columns:58px 1fr 44px; align-items:center; gap:10px; text-align:left; }
.t-pitlane .bar .t { height:8px; background:#17191c; position:relative; }
.t-pitlane .bar .t i { position:absolute; top:0; bottom:0; }
.t-pitlane .bar .t.mid::after { content:""; position:absolute; left:50%; top:-3px; bottom:-3px; width:1px; background:#3a3e45; }
.t-pitlane .bar b { color:var(--fg); font-weight:400; text-align:right; }
.t-pitlane .modes { display:flex; gap:6px; flex-wrap:wrap; justify-content:center; font-size:clamp(13px,1.3vw,16px); }
.t-pitlane .dyn { display:none; align-items:center; gap:10px; font-family:var(--cond); color:var(--dim); letter-spacing:.1em; }
.t-pitlane[data-power="dynamic"] .dyn { display:flex; }
.t-pitlane .dyn b { color:var(--fg); font-weight:400; }
.t-pitlane input[type=range] { -webkit-appearance:none; appearance:none; width:clamp(120px,16vw,220px); height:4px; background:#24272c; outline:none; }
.t-pitlane input[type=range]::-webkit-slider-thumb { -webkit-appearance:none; width:16px; height:16px; background:var(--y); transform:rotate(45deg); cursor:pointer; }
.t-pitlane .tricks { display:flex; gap:8px; flex-wrap:wrap; justify-content:center; max-width:350px; }
.t-pitlane .tricks-toggle, .t-pitlane .powerone { display:none; } /* shown only at the tight levels */
.t-pitlane .stick { width:clamp(150px,min(24vw,44vh),260px); aspect-ratio:1; border-radius:50%; background:#111316; border:1px solid var(--line);
  background-image:linear-gradient(var(--line),var(--line)), linear-gradient(var(--line),var(--line)); background-size:1px 100%, 100% 1px; background-position:center; background-repeat:no-repeat;
  box-shadow:inset 0 0 0 10px #0c0d0f, inset 0 0 40px rgba(0,0,0,.6); }
.t-pitlane .stick .stick-knob { width:36%; aspect-ratio:1; border-radius:50%; background:var(--y); box-shadow:0 0 22px rgba(255,213,0,.45); }
.t-pitlane .stick.dragging .stick-knob { box-shadow:0 0 30px rgba(255,213,0,.8); }
.t-pitlane .steer { grid-area:steer; display:flex; flex-direction:column; align-items:center; gap:12px; }
.t-pitlane .btns { display:flex; gap:clamp(10px,1.6vw,20px); }
.t-pitlane .sq { width:clamp(76px,10vw,120px); height:clamp(70px,10vh,96px); background:#111316; border:1px solid var(--line); transform:skewX(-12deg); font-size:clamp(24px,3vw,36px); }
.t-pitlane .sq.active { background:var(--y); color:#000; box-shadow:0 0 22px rgba(255,213,0,.4); }
.t-pitlane[data-steer-mode="slider"] .btns, .t-pitlane[data-steer-mode="gyro"] .btns { display:none; }
.t-pitlane .wheelbar { display:none; width:clamp(200px,24vw,320px); height:clamp(70px,10vh,92px); background:#111316; border:1px solid var(--line); position:relative; transform:skewX(-12deg); overflow:hidden; touch-action:none; cursor:grab; }
.t-pitlane[data-steer-mode="slider"] .wheelbar, .t-pitlane[data-steer-mode="gyro"] .wheelbar { display:block; }
.t-pitlane .wheelbar::before { content:""; position:absolute; inset:0; background:repeating-linear-gradient(90deg, transparent 0 calc(10% - 1px), #24272c calc(10% - 1px) 10%); }
.t-pitlane .wheelbar .fill { position:absolute; top:0; bottom:0; }
.t-pitlane .wheelbar .knob { position:absolute; top:-1px; bottom:-1px; left:50%; width:14px; margin-left:-7px; background:var(--fg); box-shadow:0 0 14px rgba(255,255,255,.5); transition:left .15s ease-out; }
.t-pitlane .wheelbar.dragging .knob { transition:none; }
.t-pitlane .lab { font-family:var(--cond); letter-spacing:.24em; color:var(--dim); font-size:12px; text-transform:uppercase; }
.t-pitlane .thr { grid-area:thr; display:flex; flex-direction:column; align-items:center; gap:10px; }
.t-pitlane .throttle { width:clamp(84px,8vw,110px); height:clamp(200px,48vh,360px); background:#111316; border:1px solid var(--line); position:relative; transform:skewX(-6deg); touch-action:none; cursor:grab; }
.t-pitlane .throttle::before { content:""; position:absolute; inset:0; background:repeating-linear-gradient(180deg, transparent 0 calc(5% - 1px), #24272c calc(5% - 1px) 5%); }
.t-pitlane .throttle .fill { position:absolute; left:0; right:0; }
.t-pitlane .throttle .mid { position:absolute; left:-8px; right:-8px; top:50%; height:2px; background:var(--fg); }
.t-pitlane .throttle .knob { position:absolute; left:-6px; right:-6px; top:50%; height:12px; margin-top:-6px; background:var(--fg); box-shadow:0 0 14px rgba(255,255,255,.5); transition:top .15s ease-out; }
.t-pitlane .throttle.dragging .knob { transition:none; }
.t-pitlane .bottom { display:flex; align-items:center; justify-content:center; gap:16px; padding:10px 16px 14px; flex-wrap:wrap; font-family:var(--cond); color:var(--dim); letter-spacing:.08em; font-size:12px; }
.t-pitlane .stop { font-family:var(--cond); font-size:20px; letter-spacing:.2em; color:#fff; background:var(--r); padding:10px 38px; transform:skewX(-12deg); box-shadow:0 0 24px rgba(225,6,0,.45); }
.t-pitlane .stop span { display:inline-block; transform:skewX(12deg); }
.t-pitlane kbd { font:11px ui-monospace,monospace; border:1px solid var(--line); padding:1px 5px; color:var(--fg); }
@media (pointer:coarse) { .t-pitlane .keys { display:none; } }
@media (orientation:portrait) { .t-pitlane .stage { grid-template-columns:1fr 1fr; grid-template-areas:"hud hud" "steer thr"; } .t-pitlane .wheelbar { width:min(46vw,220px); } .t-pitlane .sq { width:min(19vw,90px); } .t-pitlane .keys { display:none; } }
@media (max-height:520px) { .t-pitlane .rev { padding-top:6px; } .t-pitlane .keys { display:none; } .t-pitlane .bottom { padding:4px 10px 8px; } }
@media (max-width:640px) { .t-pitlane .hide-s { display:none; } .t-pitlane .top { gap:6px; } .t-pitlane .flat { padding:5px 8px; } }
/* tight levels: index.html adds tight-1..tight-4 until every control is reachable */
#play.tight-1 .keys, #play.tight-1 kbd, #play.tight-1 .bars { display:none; }
/* sizes follow the available height so stage content fits instead of spilling under STOP */
#play.tight-2 .speedrow { font-size:clamp(40px,16vh,90px); }
#play.tight-2 .throttle { height:clamp(110px,38vh,300px); }
#play.tight-2 .stick { width:clamp(110px,30vh,220px); }
#play.tight-2 .thr, #play.tight-2 .steer { gap:6px; }
/* portrait shares the throttle's stage row with the steer column: cap it against the viewport
   height so GO + throttle + REV fit at tight-1/tight-2 instead of forcing the last level */
@media (orientation:portrait) {
  #play.tight-1 .throttle { height:min(clamp(200px,48vh,360px),32vh); }
  #play.tight-2 .throttle { height:min(clamp(110px,38vh,300px),28vh); }
}
/* power modes collapse into ONE button showing the current mode, cycling on tap */
#play.tight-3 .modes { display:none; }
#play.tight-3 .powerone { display:inline-block; }
/* tricks collapse into ONE Tricks button; the list opens as a popup over the stage */
#play.tight-4 .tricks { display:none; }
#play.tight-4 .tricks-toggle { display:inline-block; font-family:var(--cond); letter-spacing:.12em; text-transform:uppercase; color:var(--fg); background:#15171a; border:1px solid var(--line); padding:6px 14px; }
#play.tight-4 .tricks.open { display:flex; flex-direction:column; flex-wrap:nowrap; align-items:stretch; justify-content:safe center; gap:6px; position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); z-index:6; width:max-content; max-width:min(80vw,320px); max-height:80%; overflow:auto; margin:0; background:rgba(8,9,10,.96); border:1px solid var(--line); padding:10px; } /* safe center: a list taller than the panel must stay scrollable from the top, not be centred into unreachable overflow */
/* the last level shrinks the throttle further so the GO/REV captions clear the stage clip */
#play.tight-4 .throttle { height:clamp(72px,22vh,160px); }
`;

const html = `
<div class="rev">${"<i></i>".repeat(15)}</div>
<div class="top">
  <span class="logo">OPEN<b>QCAR</b></span>
  <span class="tag"><span class="led"></span><b data-bind="name"></b></span>
  <span class="tag hide-s">BATT <b data-bind="batt"></b></span>
  <span class="tag hide-s">PAD <b data-bind="pad"></b></span>
  <span class="sp"></span>
  <button class="flat go when-off when-new" data-action="connect"><span>Connect</span></button>
  <button class="flat go when-off when-known" data-action="reconnect"><span>Reconnect</span></button>
  <button class="flat when-off when-known" data-action="connect"><span>Pair new</span></button>
  <button class="flat when-on" data-action="disconnect"><span>Disconnect</span></button>
  <button class="flat" data-action="lights"><span>Lights</span></button>
  <button class="flat" data-action="disco"><span>Disco</span></button>
  <button class="flat" data-action="layout"><span>Stick</span></button>
  <button class="flat" data-action="fullscreen" aria-label="Fullscreen (F)" title="Fullscreen (F)"><span>⛶</span></button>
  <button class="flat" data-action="settings" aria-label="Settings"><span>⚙</span></button>
</div>
<div class="stage">
  <div class="steer">
    <div class="lab">Steer · <span data-bind="steer"></span></div>
    <div class="btns hide-stick"><button class="sq" data-dir="left" aria-label="Steer left">◀</button><button class="sq" data-dir="right" aria-label="Steer right">▶</button></div>
    <div class="wheelbar hide-stick" data-wheel><div class="fill" data-ref="wfill"></div><div class="knob" data-ref="wknob"></div></div>
    <button class="flat show-gyro" data-action="gyroCentre"><span>Centre tilt</span></button>
  </div>
  <div class="hud">
    <div class="speedrow" data-fit><div class="speed" data-bind="speed"></div><div class="gear" data-ref="gear" data-bind="gear"></div></div>
    <div class="unit">POWER OUTPUT % · <span data-bind="power"></span></div>
    <div class="bars">
      <div class="bar">THROTTLE<div class="t"><i data-ref="bthr"></i></div><b data-bind="speed"></b></div>
      <div class="bar">STEER<div class="t mid"><i data-ref="bsteer"></i></div><b data-bind="steerShort"></b></div>
      <div class="bar">BATTERY<div class="t"><i data-ref="bbatt" style="left:0;background:var(--fg)"></i></div><b data-bind="batt"></b></div>
    </div>
    <div class="modes"><button class="flat" data-power="chill"><span>Chill</span></button><button class="flat" data-power="normal"><span>Normal</span></button><button class="flat" data-power="turbo"><span>Turbo</span></button><button class="flat" data-power="dynamic"><span>Dynamic</span></button></div>
    <button class="flat powerone" data-action="powerNext" title="Tap to cycle power mode"><span data-bind="power"></span></button>
    <label class="dyn">PWR <input type="range" min="0" max="100" data-dyn> <b data-bind="dyn"></b> → <b data-bind="dynSpeed"></b></label>
    <div class="tricks" data-ref="tricks"><button class="flat" data-trick="uLeft"><span>↶ U-turn</span></button><button class="flat" data-trick="jTurn"><span>J-turn</span></button><button class="flat" data-trick="uRight"><span>U-turn ↷</span></button>
      <button class="flat" data-trick="donut"><span>Donut</span></button><button class="flat" data-trick="fig8"><span>Fig 8</span></button><button class="flat" data-trick="slalom"><span>Slalom</span></button><button class="flat" data-trick="launch"><span>Launch</span></button></div>
  </div>
  <div class="thr">
    <div class="lab hide-stick" data-fit>GO</div>
    <div class="stick show-stick" data-stick aria-label="One-finger stick: up to go, down to reverse, sideways to steer"><div class="stick-knob"></div></div>
    <div class="lab show-stick">STICK · GO / STEER</div>
    <div class="throttle hide-stick" data-pedal><div class="fill" data-ref="tfill"></div><div class="mid"></div><div class="knob" data-ref="tknob"></div></div>
    <div class="lab hide-stick" data-fit>REV</div>
  </div>
</div>
<div class="bottom"><button class="stop" data-action="stop"><span>STOP</span></button>
  <span class="keys"><kbd>WASD</kbd> drive · <kbd>⇧</kbd> turbo · <kbd>L</kbd> lights · <kbd>X</kbd> disco · <kbd>F</kbd> fullscreen · <kbd>U</kbd><kbd>I</kbd><kbd>J</kbd><kbd>O</kbd><kbd>K</kbd><kbd>N</kbd><kbd>P</kbd> tricks · <kbd>−</kbd><kbd>=</kbd> power · <kbd>T</kbd> steer mode · <kbd>Space</kbd> stop · 🎮 RT/LT · stick · A/X/Y/B · LB/RB</span></div>
`;

function update(root, s, ref) {
  // rev lights: 5 green, 5 red, 5 blue, lit with output speed
  const lit = Math.round((s.speed / 100) * 15);
  [...root.querySelector(".rev").children].forEach((el, i) => (el.className = i < lit ? (i < 5 ? "g" : i < 10 ? "r" : "b") : ""));
  ref.gear.className = `gear ${s.gear}`;
  const thrColor = s.back ? "var(--r)" : "var(--g)";
  Object.assign(ref.bthr.style, { left: "0", width: `${s.speed}%`, background: thrColor });
  const half = `${Math.abs(s.steer) * 50}%`;
  Object.assign(ref.bsteer.style, s.steer < 0 ? { right: "50%", left: "auto", width: half, background: "var(--y)" } : { left: "50%", right: "auto", width: half, background: "var(--y)" });
  ref.bbatt.style.width = `${s.battery ?? 0}%`;
  // slider steering bar: fill shows output intent, knob follows the finger
  Object.assign(ref.wfill.style, s.steer < 0
    ? { right: "50%", left: "auto", width: half, background: "linear-gradient(270deg, rgba(255,213,0,.9), rgba(255,213,0,.25))" }
    : { left: "50%", right: "auto", width: half, background: "linear-gradient(90deg, rgba(255,213,0,.9), rgba(255,213,0,.25))" });
  ref.wknob.style.left = `${50 + s.wheel * 46}%`;
  // throttle: fill from centre shows output, knob follows the finger
  const h = `${(s.speed / 100) * 50}%`;
  Object.assign(ref.tfill.style, s.back
    ? { top: "50%", bottom: "auto", height: h, background: "linear-gradient(180deg, rgba(225,6,0,.25), var(--r))" }
    : { bottom: "50%", top: "auto", height: s.fwd ? h : "0", background: "linear-gradient(0deg, rgba(0,210,106,.25), var(--g))" });
  ref.tknob.style.top = `${50 - s.pedal * 46}%`;
}

export default { id: "pitlane", label: "Pit Lane", css, html, update };
