// Theme D · Cockpit: leather, chrome dials, steering wheel and pedals. Hooks (data-*) are bound generically by index.html.
const css = `
.t-cockpit { --fg:#efe9df; --dim:#9a9286; --amber:#ffb347; --red:#e43d30; --ok:#7dff9a;
  --chrome:linear-gradient(180deg,#f4f4f4,#9c9c9c 45%,#d8d8d8 55%,#6f6f6f);
  height:100dvh; color:var(--fg); font:600 13px/1.3 "Avenir Next",system-ui,sans-serif; user-select:none; -webkit-user-select:none; overflow:hidden; position:relative;
  background:radial-gradient(ellipse at 50% 30%, #3a2a22 0%, #1a1310 60%, #0e0a08 100%); display:grid; grid-template-rows:auto 1fr auto; }
.t-cockpit::before { content:""; position:absolute; inset:0; pointer-events:none; opacity:.35;
  background-image:radial-gradient(rgba(0,0,0,.5) 1px, transparent 1.2px), radial-gradient(rgba(255,255,255,.04) 1px, transparent 1.2px); background-size:5px 5px, 7px 7px; background-position:0 0, 2px 3px; }
.t-cockpit button { font:inherit; color:inherit; background:none; border:0; padding:0; border-radius:0; cursor:pointer; touch-action:none; }
.t-cockpit .top { position:relative; display:flex; align-items:center; gap:12px; padding:8px clamp(12px,2.4vw,28px); flex-wrap:wrap;
  background:linear-gradient(180deg,#2a2a2c,#18181a); border-bottom:1px solid #000; box-shadow:0 1px 0 #3a3a3c inset, 0 4px 14px rgba(0,0,0,.6); }
.t-cockpit .plate { font:800 clamp(14px,1.6vw,18px) "Futura","Avenir Next",sans-serif; letter-spacing:.24em; color:#d9d3c8; text-shadow:0 -1px 0 #000; }
.t-cockpit .lamp { display:flex; align-items:center; gap:7px; color:var(--dim); font-size:11px; letter-spacing:.14em; text-transform:uppercase; }
.t-cockpit .lamp i { width:10px; height:10px; border-radius:50%; background:#3a2e1c; box-shadow:inset 0 1px 2px #000; }
.t-cockpit.is-connected .lamp.link i, .t-cockpit.pad-on .lamp.padl i { background:var(--ok); box-shadow:0 0 10px var(--ok); }
.t-cockpit.lights-on .lamp.lamps i { background:var(--amber); box-shadow:0 0 10px var(--amber); }
.t-cockpit .lamp b { color:var(--fg); font-weight:600; letter-spacing:.06em; text-transform:none; }
.t-cockpit .sp { flex:1; }
.t-cockpit .toggle { display:flex; flex-direction:column; align-items:center; gap:3px; font-size:10px; letter-spacing:.16em; color:var(--dim); }
.t-cockpit .toggle .sw { width:18px; height:30px; border-radius:9px; background:#0d0d0e; box-shadow:inset 0 2px 4px #000; position:relative; }
.t-cockpit .toggle .sw::after { content:""; position:absolute; left:3px; top:3px; width:12px; height:14px; border-radius:6px; background:var(--chrome); transition:top .12s; }
.t-cockpit .toggle.on .sw::after { top:13px; }
.t-cockpit .ignite { font:700 11px "Avenir Next",sans-serif; letter-spacing:.16em; padding:8px 12px; border-radius:8px; background:linear-gradient(180deg,#3d6b3f,#1f3a20); border:1px solid #000; box-shadow:inset 0 1px 0 #6a9c6c, 0 3px 0 #000; color:#dfffe0; }
.t-cockpit .ignite.alt { background:linear-gradient(180deg,#3a3a3d,#1e1e20); box-shadow:inset 0 1px 0 #5a5a5e, 0 3px 0 #000; color:#d9d3c8; }
/* the top bar is one row on short screens: a wrapped CONNECT or status text would cost a whole line */
.t-cockpit .lamp, .t-cockpit .ignite { white-space:nowrap; }
.t-cockpit .stage { position:relative; display:grid; grid-template-columns:1fr minmax(260px,1.3fr) 1fr; grid-template-areas:"steer hud thr"; align-items:center; gap:2vw; padding:0 clamp(12px,3vw,40px); min-height:0; overflow:hidden; }
.t-cockpit .steer { grid-area:steer; display:flex; flex-direction:column; align-items:center; gap:10px; }
.t-cockpit .wheelwrap { width:clamp(150px,min(20vw,36vh),260px); aspect-ratio:1; touch-action:none; cursor:grab; }
.t-cockpit .wheelwrap.dragging { cursor:grabbing; }
.t-cockpit .wheel { width:100%; height:100%; filter:drop-shadow(0 14px 18px rgba(0,0,0,.7)); transition:transform .12s ease-out; }
.t-cockpit .wheelwrap.dragging .wheel { transition:none; }
.t-cockpit .paddles { display:flex; gap:12px; }
.t-cockpit .push { font:700 11px "Avenir Next",sans-serif; letter-spacing:.16em; color:#d9d3c8; text-transform:uppercase; padding:9px 12px; border-radius:8px; border:1px solid #000;
  background:linear-gradient(180deg,#3a3a3d,#1e1e20); box-shadow:inset 0 1px 0 #5a5a5e, 0 4px 0 #000, 0 6px 10px rgba(0,0,0,.6); }
.t-cockpit .push.on, .t-cockpit .push.active { color:var(--amber); text-shadow:0 0 6px var(--amber); transform:translateY(2px); box-shadow:inset 0 1px 0 #5a5a5e, 0 2px 0 #000; }
.t-cockpit .paddle { width:clamp(64px,7vw,84px); height:clamp(48px,7vh,60px); font-size:20px; }
.t-cockpit .cap { font-size:11px; letter-spacing:.2em; color:var(--dim); text-transform:uppercase; }
.t-cockpit .hud { grid-area:hud; display:flex; flex-direction:column; align-items:center; gap:clamp(6px,1.4vh,12px); }
.t-cockpit .cluster { display:flex; align-items:flex-end; gap:clamp(6px,1.2vw,14px); }
.t-cockpit .dial { width:clamp(190px,min(26vw,42vh),330px); aspect-ratio:1; filter:drop-shadow(0 12px 20px rgba(0,0,0,.7)); }
.t-cockpit .mini { width:clamp(70px,min(9vw,15vh),110px); aspect-ratio:1; filter:drop-shadow(0 8px 12px rgba(0,0,0,.7)); }
.t-cockpit .needle { transition:transform .1s linear; transform-origin:100px 100px; }
.t-cockpit .bneedle { transition:transform .4s ease; transform-origin:50px 50px; }
.t-cockpit .rotary { display:flex; align-items:center; gap:12px; flex-wrap:wrap; justify-content:center; }
/* power selector: labels sit on an arc around the knob, so its pointer lands on each one */
.t-cockpit .dialset { --k:clamp(54px,6vw,68px); --r:calc(var(--k) / 2 + 16px); position:relative; width:calc(var(--k) / 2 + var(--r) + 84px); height:calc(var(--r) * 1.75 + 18px); flex:none; }
.t-cockpit .dialset .knob { position:absolute; left:0; top:50%; margin-top:calc(var(--k) / -2); }
.t-cockpit .knob { width:var(--k,clamp(54px,6vw,68px)); aspect-ratio:1; border-radius:50%; background:conic-gradient(from 0deg,#555,#bbb,#555,#bbb,#555,#bbb,#555,#bbb,#555); box-shadow:0 6px 12px rgba(0,0,0,.7), inset 0 0 0 4px #2a2a2a; position:relative; transition:transform .2s cubic-bezier(.3,1.5,.5,1); }
.t-cockpit .knob::after { content:""; position:absolute; left:50%; top:8%; width:4px; height:30%; transform:translateX(-50%); background:var(--amber); border-radius:2px; box-shadow:0 0 6px var(--amber); }
.t-cockpit .marks { position:absolute; inset:0; pointer-events:none; font-size:11px; letter-spacing:.14em; text-transform:uppercase; }
.t-cockpit .marks button { position:absolute; pointer-events:auto; white-space:nowrap; color:var(--dim); text-align:left; padding:3px 0;
  left:calc(var(--k) / 2 + sin(var(--a)) * var(--r)); top:calc(50% - cos(var(--a)) * var(--r));
  transform:translateY(-50%); } /* level text: the arc position comes from --a/--r above, the label itself stays horizontal */
.t-cockpit .marks button::before { content:""; display:inline-block; width:5px; height:5px; margin-right:6px; border-radius:50%; background:#3a332a; vertical-align:middle; }
.t-cockpit .marks button.on::before { background:var(--amber); box-shadow:0 0 6px var(--amber); } .t-cockpit .marks button.on { color:var(--amber); text-shadow:0 0 6px var(--amber); }
.t-cockpit .dyn { display:none; align-items:center; gap:10px; font-size:11px; letter-spacing:.14em; color:var(--dim); }
.t-cockpit[data-power="dynamic"] .dyn { display:flex; }
.t-cockpit .dyn b { color:var(--fg); }
.t-cockpit input[type=range] { -webkit-appearance:none; appearance:none; width:clamp(110px,14vw,170px); height:10px; border-radius:5px; background:#0b0b0c; box-shadow:inset 0 2px 3px #000; outline:none; }
.t-cockpit input[type=range]::-webkit-slider-thumb { -webkit-appearance:none; width:16px; height:26px; border-radius:4px; background:var(--chrome); box-shadow:0 3px 6px #000; cursor:pointer; }
.t-cockpit .btns { display:flex; gap:10px; flex-wrap:wrap; justify-content:center; max-width:440px; }
.t-cockpit .tricks-toggle { display:none; } /* shown only at tight-4 */
.t-cockpit .stick { width:clamp(150px,min(22vw,40vh),250px); aspect-ratio:1; border-radius:50%; border:6px solid #8d8d8d;
  background:radial-gradient(circle at 50% 50%, #2a211c 0%, #15100d 70%); box-shadow:0 12px 20px rgba(0,0,0,.7), inset 0 4px 12px rgba(0,0,0,.8), 0 0 0 2px #000; }
.t-cockpit .stick::before { content:""; position:absolute; inset:18%; border-radius:50%; border:1px dashed rgba(255,179,71,.25); }
.t-cockpit .stick .stick-knob { width:40%; aspect-ratio:1; border-radius:50%; background:radial-gradient(circle at 38% 32%, #fff, #bdbdbd 35%, #5c5c5c 80%); box-shadow:0 8px 14px rgba(0,0,0,.75); }
.t-cockpit .stick.dragging .stick-knob { box-shadow:0 4px 8px rgba(0,0,0,.75), 0 0 14px rgba(255,179,71,.5); }
.t-cockpit .thr { grid-area:thr; display:flex; align-items:flex-end; justify-content:center; gap:clamp(10px,1.4vw,18px); }
.t-cockpit .pedal { border-radius:10px 10px 18px 18px; box-shadow:0 12px 20px rgba(0,0,0,.7); position:relative; transition:transform .12s ease-out, filter .12s; touch-action:none; cursor:ns-resize;
  background-image:repeating-linear-gradient(180deg, rgba(0,0,0,.45) 0 4px, transparent 4px 12px), linear-gradient(90deg,#8d8d8d,#e6e6e6 30%,#a9a9a9 55%,#6c6c6c); }
.t-cockpit .pedal.gas { width:clamp(62px,7vw,86px); height:clamp(170px,40vh,280px); transform:perspective(400px) rotateX(18deg) translateY(6px); }
.t-cockpit .pedal.brk { width:clamp(70px,8vw,96px); height:clamp(96px,22vh,150px); }
.t-cockpit .pedal.dragging { transition:none; }
.t-cockpit .pedal span b { color:var(--amber); font-weight:700; }
.t-cockpit .pedal span { position:absolute; bottom:-22px; left:0; right:0; text-align:center; font-size:10px; letter-spacing:.2em; color:var(--dim); }
.t-cockpit .bottom { position:relative; display:flex; justify-content:center; align-items:center; gap:18px; padding:16px 16px 14px; flex-wrap:wrap; }
.t-cockpit .estop { width:clamp(66px,7vw,80px); aspect-ratio:1; border-radius:50% !important; border:6px solid var(--amber) !important; background:radial-gradient(circle at 40% 35%,#ff7a6e,var(--red) 55%,#8c120a) !important; box-shadow:0 6px 12px #000, inset 0 -4px 8px rgba(0,0,0,.4); color:#fff; font:800 12px "Futura",sans-serif; letter-spacing:.1em; }
.t-cockpit .estop:active { transform:translateY(3px); }
.t-cockpit .keys { font-size:11px; letter-spacing:.08em; color:var(--dim); }
.t-cockpit kbd { font:11px ui-monospace,monospace; background:#1e1e20; border:1px solid #000; border-radius:4px; padding:1px 5px; color:var(--fg); box-shadow:0 2px 0 #000; }
@media (pointer:coarse) { .t-cockpit .keys { display:none; } }
@media (orientation:portrait) { .t-cockpit .stage { grid-template-columns:1fr 1fr; grid-template-areas:"hud hud" "steer thr"; } .t-cockpit .keys, .t-cockpit .mini { display:none; } .t-cockpit .dial { width:min(64vw,34vh); } .t-cockpit .wheelwrap { width:min(36vw,22vh); } }
/* short screens: hide only cosmetic bits; the tight levels own .btns (tricks) and .mini visibility */
@media (max-height:520px) { .t-cockpit .keys, .t-cockpit .cap, .t-cockpit .hide-s { display:none; } .t-cockpit .top { padding:4px 12px; flex-wrap:nowrap; } .t-cockpit .toggle .sw { height:24px; } .t-cockpit .toggle.on .sw::after { top:7px; } .t-cockpit .bottom { padding:4px 10px 8px; } .t-cockpit .pedal span { display:none; } .t-cockpit .paddle { height:40px; } }
@media (max-width:640px) { .t-cockpit .hide-s { display:none; } .t-cockpit .plate { letter-spacing:.12em; } .t-cockpit .top { gap:8px; } }
/* tight levels: index.html adds tight-1..tight-4 until every control is reachable */
#play.tight-1 .keys, #play.tight-1 kbd, #play.tight-1 .mini { display:none; }
/* sizes follow the available height so stage content fits instead of spilling under STOP */
#play.tight-2 .dial { width:clamp(64px,24vh,190px); }
#play.tight-2 .wheelwrap { width:clamp(90px,28vh,190px); }
#play.tight-2 .pedal.gas { height:clamp(100px,32vh,220px); }
#play.tight-2 .pedal.brk { height:clamp(80px,20vh,130px); }
#play.tight-2 .stick { width:clamp(90px,26vh,190px); }
/* the power knob shrinks with the dialset arc, so the rotary row fits a short stage too; the
   arc is a touch wider so the t2 label boxes below stay clear of each other */
#play.tight-2 .dialset { --k:clamp(40px,7vh,58px); --r:calc(var(--k) / 2 + 6px); height:calc(var(--k) + 10px); }
/* the arc labels must not overlap their neighbours at this level: compact type on a slightly
   wider arc keeps ~13px of vertical spread against a 9px box; the knob still points at each --a */
#play.tight-2 .marks button { padding:0; line-height:1; font-size:9px; }
#play.tight-2 .steer, #play.tight-2 .thr { gap:6px; } #play.tight-2 .hud { gap:4px; }
/* the knob already cycles: at tight-3 only the selected mode label stays */
#play.tight-3 .marks button:not(.on) { display:none; }
/* t3/t4: real vh/vmin cuts - the stage row itself has to fit, in both orientations */
#play.tight-3 .wheelwrap { width:clamp(64px,22vh,150px); }
#play.tight-3 .dial { width:clamp(52px,18vh,150px); }
#play.tight-3 .pedal.gas { width:clamp(48px,7vw,72px); height:clamp(72px,24vh,180px); }
#play.tight-3 .pedal.brk { width:clamp(52px,8vw,80px); height:clamp(56px,14vh,110px); }
#play.tight-3 .stick { width:clamp(72px,24vh,150px); }
#play.tight-3 .paddle { width:clamp(52px,7vw,76px); height:clamp(34px,6vh,60px); }
#play.tight-3 .paddles { gap:8px; }
#play.tight-3 .smodes .push { padding:3px 7px; font-size:9px; }
#play.tight-3 .cap { display:none; }
#play.tight-3 .steer, #play.tight-3 .thr { gap:4px; } #play.tight-3 .hud { gap:3px; }
/* t3: the top bar must stay one line at phone widths - shrink the chrome so no toggle is clipped */
#play.tight-3 .plate { display:none; }
#play.tight-3 .lamp { font-size:9px; letter-spacing:.06em; }
#play.tight-3 .ignite { padding:5px 8px; font-size:10px; }
#play.tight-3 .toggle { font-size:8px; }
#play.tight-4 .wheelwrap { width:clamp(48px,16vh,110px); }
#play.tight-4 .dial { width:clamp(44px,15vh,120px); }
#play.tight-4 .pedal.gas { height:clamp(64px,20vh,150px); }
#play.tight-4 .pedal.brk { height:clamp(48px,12vh,96px); }
#play.tight-4 .dialset { --k:clamp(34px,6vh,50px); --r:calc(var(--k) / 2 + 2px); height:calc(var(--k) + 10px); }
#play.tight-4 .paddle { height:32px; }
#play.tight-4 .smodes .push { padding:2px 6px; font-size:8px; }
/* tricks collapse into ONE Tricks button; the list opens as a popup over the stage */
#play.tight-4 .btns { display:none; }
#play.tight-4 .tricks-toggle { display:block; font:700 11px "Avenir Next",sans-serif; letter-spacing:.16em; color:#d9d3c8; text-transform:uppercase; padding:6px 10px; border-radius:8px; border:1px solid #000; background:linear-gradient(180deg,#3a3a3d,#1e1e20); box-shadow:inset 0 1px 0 #5a5a5e, 0 4px 0 #000; }
#play.tight-4 .btns.open { display:flex; position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); z-index:6; flex-direction:column; flex-wrap:nowrap; align-items:stretch; justify-content:safe center; gap:6px; width:max-content; max-width:min(80vw,320px); max-height:80%; overflow:auto; margin:0; background:rgba(14,10,8,.96); border:1px solid #3a332a; padding:10px; } /* safe center: a list taller than the panel must stay scrollable from the top, not be centred into unreachable overflow */
/* last resort: index.html adds wheel-off when tight-4 still doesn't fit; the wheel graphic is
   decorative (the paddles still steer), so the wheelwrap goes and the stage shrinks with it */
#play.wheel-off .wheelwrap { display:none; }
`;

const html = `
<div class="top">
  <span class="plate">OPEN·QCAR</span>
  <span class="lamp link"><i></i><b data-bind="name"></b></span>
  <span class="lamp lamps hide-s"><i></i>Lamps</span>
  <span class="lamp padl hide-s"><i></i>Pad</span>
  <span class="sp"></span>
  <button class="ignite when-off when-new" data-action="connect">● CONNECT</button>
  <button class="ignite when-off when-known" data-action="reconnect">● RECONNECT</button>
  <button class="ignite alt when-off when-known" data-action="connect">PAIR NEW</button>
  <button class="ignite alt when-on" data-action="disconnect">DISCONNECT</button>
  <button class="toggle" data-action="lights"><span class="sw"></span>LIGHT</button>
  <button class="toggle" data-action="disco"><span class="sw"></span>DISCO</button>
  <button class="toggle" data-action="layout"><span class="sw"></span>STICK</button>
  <button class="toggle" data-action="fullscreen" title="Fullscreen (F)"><span class="sw"></span>FULL</button>
  <button class="toggle" data-action="settings"><span class="sw"></span>SETUP</button>
</div>
<div class="stage">
  <div class="steer">
    <div class="wheelwrap hide-stick" data-wheel>
      <svg class="wheel" data-ref="wheel" viewBox="0 0 200 200" aria-label="steering wheel: drag left or right">
        <defs><linearGradient id="ck-rim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4038"/><stop offset=".5" stop-color="#1b1714"/><stop offset="1" stop-color="#3a312a"/></linearGradient>
        <linearGradient id="ck-met" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eee"/><stop offset=".5" stop-color="#8d8d8d"/><stop offset="1" stop-color="#cfcfcf"/></linearGradient></defs>
        <circle cx="100" cy="100" r="86" fill="none" stroke="url(#ck-rim)" stroke-width="22"/>
        <circle cx="100" cy="100" r="86" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="1" stroke-dasharray="2 5"/>
        <path d="M100 100 L26 112 M100 100 L174 112 M100 100 L100 178" stroke="url(#ck-met)" stroke-width="16" stroke-linecap="round"/>
        <circle cx="100" cy="100" r="28" fill="#1b1714" stroke="url(#ck-met)" stroke-width="4"/>
        <text x="100" y="105" text-anchor="middle" font-family="Futura" font-size="15" font-weight="700" fill="#d9d3c8">Q</text>
        <rect x="95" y="8" width="10" height="16" rx="2" fill="#ffb347"/>
      </svg>
    </div>
    <div class="paddles hide-stick"><button class="push paddle" data-dir="left" aria-label="Steer left">◀</button><button class="push paddle" data-dir="right" aria-label="Steer right">▶</button></div>
    <div class="cap">Steer · <span data-bind="steer"></span></div>
    <button class="push show-gyro" data-action="gyroCentre">Centre tilt</button>
  </div>
  <div class="hud">
    <div class="cluster">
      <svg class="mini" viewBox="0 0 100 100" aria-label="battery gauge">
        <defs><linearGradient id="ck-chr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f4f4"/><stop offset=".5" stop-color="#777"/><stop offset="1" stop-color="#ddd"/></linearGradient></defs>
        <circle cx="50" cy="50" r="46" fill="#0c0c0d" stroke="url(#ck-chr)" stroke-width="5"/>
        <path d="M27.4 72.6 A32 32 0 1 1 72.6 72.6" fill="none" stroke="#3a332a" stroke-width="3"/>
        <path d="M27.4 72.6 A32 32 0 0 1 18.2 46" fill="none" stroke="#e43d30" stroke-width="3"/>
        <text x="24" y="86" font-size="10" fill="#9a9286" text-anchor="middle">E</text><text x="76" y="86" font-size="10" fill="#9a9286" text-anchor="middle">F</text>
        <line class="bneedle" data-ref="bneedle" x1="50" y1="50" x2="50" y2="24" stroke="#ffb347" stroke-width="3" stroke-linecap="round"/>
        <circle cx="50" cy="50" r="5" fill="#ddd"/><text x="50" y="74" font-size="9" fill="#efe9df" text-anchor="middle" data-bind="batt"></text>
      </svg>
      <svg class="dial" data-fit viewBox="0 0 200 200" aria-label="speedometer">
        <defs>
          <linearGradient id="ck-bez" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fafafa"/><stop offset=".45" stop-color="#8a8a8a"/><stop offset=".55" stop-color="#d0d0d0"/><stop offset="1" stop-color="#5e5e5e"/></linearGradient>
          <radialGradient id="ck-face" cx="50%" cy="40%"><stop offset="0" stop-color="#22201e"/><stop offset="1" stop-color="#0a0908"/></radialGradient>
        </defs>
        <circle cx="100" cy="100" r="96" fill="url(#ck-bez)"/><circle cx="100" cy="100" r="86" fill="url(#ck-face)"/>
        <g data-ref="ticks" stroke="#efe9df"></g>
        <g data-ref="labels" font-family="Futura,Avenir Next" font-size="12" fill="#efe9df" text-anchor="middle"></g>
        <path d="M 156.6 156.6 A 80 80 0 0 0 175.6 125.9" fill="none" stroke="#e43d30" stroke-width="7"/>
        <text x="100" y="150" text-anchor="middle" font-family="Futura" font-size="28" font-weight="700" fill="#ffb347" data-bind="speed"></text>
        <text x="100" y="166" text-anchor="middle" font-size="8" letter-spacing="3" fill="#9a9286">POWER %</text>
        <text x="100" y="78" text-anchor="middle" font-family="Futura" font-size="14" font-weight="700" data-ref="gear" data-bind="gear"></text>
        <line class="needle" data-ref="needle" x1="100" y1="100" x2="100" y2="28" stroke="#ff5a3c" stroke-width="3.5" stroke-linecap="round" style="filter:drop-shadow(0 0 3px #ff5a3c)"/>
        <circle cx="100" cy="100" r="9" fill="url(#ck-bez)"/>
      </svg>
    </div>
    <div class="rotary">
      <div class="dialset">
        <button class="knob" data-ref="knob" data-action="powerNext" aria-label="Next power mode"></button>
        <div class="marks"><button data-power="chill" style="--a:38deg">Chill</button><button data-power="normal" style="--a:73deg">Normal</button><button data-power="turbo" style="--a:108deg">Turbo</button><button data-power="dynamic" style="--a:143deg">Dynamic</button></div>
      </div>
      <label class="dyn"><input type="range" min="0" max="100" data-dyn><b data-bind="dyn"></b>→<b data-bind="dynSpeed"></b></label>
    </div>
    <div class="btns" data-ref="tricks"><button class="push" data-trick="uLeft">↶ U-turn</button><button class="push" data-trick="jTurn">J-turn</button><button class="push" data-trick="uRight">U-turn ↷</button>
      <button class="push" data-trick="donut">Donut</button><button class="push" data-trick="fig8">Fig 8</button><button class="push" data-trick="slalom">Slalom</button><button class="push" data-trick="launch">Launch</button></div>
  </div>
  <div class="thr"><div class="stick show-stick" data-stick aria-label="One-finger stick: up to go, down to reverse, sideways to steer"><div class="stick-knob"></div></div><div class="pedal brk hide-stick" data-throttle="back" data-ref="brk" aria-label="Reverse: slide for more"><span>REV <b data-ref="brkPct"></b></span></div><div class="pedal gas hide-stick" data-throttle="fwd" data-ref="gas" aria-label="Accelerate: slide for more"><span>GAS <b data-ref="gasPct"></b></span></div></div>
</div>
<div class="bottom"><button class="estop" data-action="stop">STOP</button><span class="keys"><kbd>W A S D</kbd> drive · <kbd>⇧</kbd> turbo · <kbd>L</kbd> lamps · <kbd>X</kbd> disco · <kbd>F</kbd> fullscreen · <kbd>U</kbd><kbd>I</kbd><kbd>J</kbd><kbd>O</kbd><kbd>K</kbd><kbd>N</kbd><kbd>P</kbd> tricks · <kbd>−</kbd><kbd>=</kbd> power · <kbd>T</kbd> steer mode · 🎮 RT/LT + stick</span></div>
`;

function mount(root, ref) {
  // speedometer: 0..100 over a 270° sweep starting bottom-left (225°)
  const NS = "http://www.w3.org/2000/svg";
  for (let v = 0; v <= 100; v += 5) {
    const a = ((225 - v * 2.7) * Math.PI) / 180, major = v % 10 === 0;
    const l = document.createElementNS(NS, "line");
    const r2 = major ? 70 : 75;
    l.setAttribute("x1", 100 + 80 * Math.cos(a)); l.setAttribute("y1", 100 - 80 * Math.sin(a));
    l.setAttribute("x2", 100 + r2 * Math.cos(a)); l.setAttribute("y2", 100 - r2 * Math.sin(a));
    l.setAttribute("stroke-width", major ? 2.5 : 1.2);
    ref.ticks.appendChild(l);
    if (v % 20 === 0) {
      const t = document.createElementNS(NS, "text");
      t.setAttribute("x", 100 + 58 * Math.cos(a)); t.setAttribute("y", 104 - 58 * Math.sin(a)); t.textContent = v;
      ref.labels.appendChild(t);
    }
  }
}

const KNOB = { chill: 38, normal: 73, turbo: 108, dynamic: 143 }; // same angles as the labels' --a
function update(root, s, ref) {
  ref.needle.style.transform = `rotate(${(Math.min(100, s.speed) - 50) * 2.7}deg)`;
  ref.needle.setAttribute("stroke", s.back ? "#ff3b30" : "#ff5a3c");
  ref.gear.setAttribute("fill", { N: "#9a9286", D: "#7dff9a", R: "#ff5a3c", T: "#ffb347" }[s.gear]);
  ref.bneedle.style.transform = `rotate(${((s.battery ?? 0) - 50) * 2.7}deg)`;
  ref.wheel.style.transform = `rotate(${(s.wheel || s.steer) * 120}deg)`;
  ref.knob.style.transform = `rotate(${KNOB[s.power] ?? 0}deg)`;
  // pedal travel: finger position while held, otherwise the output (keyboard / controller)
  const gas = s.pedal > 0 ? s.pedal : s.fwd ? s.speed / 100 : 0;
  const rev = s.pedal < 0 ? -s.pedal : s.back ? s.speed / 100 : 0;
  ref.gas.style.transform = `perspective(400px) rotateX(${18 + gas * 22}deg) translateY(${6 + gas * 12}px)`;
  ref.gas.style.filter = gas ? `brightness(${1 - gas * 0.2}) drop-shadow(0 0 ${4 + gas * 12}px rgba(125,255,154,.5))` : "";
  ref.brk.style.transform = `perspective(400px) rotateX(${rev * 22}deg) translateY(${rev * 10}px)`;
  ref.brk.style.filter = rev ? `brightness(${1 - rev * 0.2}) drop-shadow(0 0 ${4 + rev * 12}px rgba(228,61,48,.6))` : "";
  ref.gasPct.textContent = s.fwd ? s.speed : "";
  ref.brkPct.textContent = s.back ? s.speed : "";
}

export default { id: "cockpit", label: "Cockpit", css, html, mount, update };
