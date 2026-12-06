const STORAGE_KEY_KILLED = 'lumiverse_aero_killed';
const STORAGE_KEY_NOTE_1 = 'lumiverse_aero_note_1';
const STORAGE_KEY_NOTE_2 = 'lumiverse_aero_note_2';
const DOCK_HOST_ID = 'spindle-aero-dock-host';
const DESKTOP_ID = 'spindle-aero-desktop';
const WIDGET_DRAWER_ID = 'spindle-aerolog-widgets';

// Optional: Paste a direct image URL for the Desktop wallpaper.
// Leave empty ("") for the built-in CSS Frutiger Aero sky + grass scene.
const CUSTOM_DESKTOP_BG = '';

const AEROLOG_CSS = `
  /* =========================================================
     AEROLOG CHAT VIEW — HIGH-CONTRAST MOBILE-SAFE OVERHAUL
     ========================================================= */
  :root {
    --lumiverse-primary: #1ea7fd;
    --lumiverse-primary-hover: #0086e0;
    --lumiverse-bg: #e4f7ff;
    --lumiverse-surface: #f4fbff;
    --lumiverse-border: #7ec4e8;
    --lumiverse-text: #0f2942;
    --lumiverse-text-muted: #3b6385;

    --aero-win-blue: linear-gradient(180deg, #9ce0ff 0%, #4cb8f4 49%, #2ba0e6 51%, #6bd0ff 100%);
    --aero-win-green: linear-gradient(180deg, #c6f786 0%, #83db35 49%, #67c41d 51%, #a4eb5c 100%);
    --aero-pill: linear-gradient(180deg, #ffffff 0%, #e4f5ff 50%, #c8ebff 52%, #eefaff 100%);
  }

  /* Soft Icy Aerolog Background */
  html,
  body,
  #root,
  #app {
    font-family: "Segoe UI", "Tahoma", system-ui, -apple-system, sans-serif !important;
    color: #0f2942 !important;
    background:
      radial-gradient(circle at 12% 14%, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0) 32%),
      radial-gradient(circle at 88% 18%, rgba(168, 255, 224, 0.55) 0%, rgba(168, 255, 224, 0) 38%),
      linear-gradient(180deg, #d6f2ff 0%, #eefaff 48%, #dcf9f0 100%) !important;
    background-attachment: fixed !important;
  }

  /* FIX INVISIBLE WHITE-ON-WHITE TEXT ACROSS LUMIVERSE */
  #root,
  #app,
  #root h1, #root h2, #root h3, #root h4, #root h5, #root h6,
  #root p, #root span, #root label, #root li, #root div,
  #app h1, #app h2, #app h3, #app h4, #app h5, #app h6,
  #app p, #app span, #app label, #app li, #app div {
    color: #0f2942;
  }

  /* Force readable text inside light panels, lists, modals & messages */
  [class*="modal"] *,
  [class*="drawer"] *,
  [class*="panel"] *,
  [class*="sidebar"] *,
  [class*="header"] *,
  [class*="list"] *,
  [class*="card"] *,
  [class*="message"] *,
  article * {
    color: #0f2942 !important;
  }

  /* Keep links / dialogue quotes crisp deep blue */
  a,
  [class*="quote"],
  em,
  q {
    color: #005fa3 !important;
  }

  /* Keep dark code blocks & dark counter badges readable */
  pre, pre *, code, code * {
    background: #0d2538 !important;
    color: #e6f7ff !important;
  }

  /* Headers, Drawers, Sidebars & Modals -> Aerolog Window Chrome */
  header,
  nav,
  aside,
  [class*="header"],
  [class*="sidebar"],
  [class*="drawer"],
  [class*="modal"],
  [class*="panel"] {
    background: rgba(246, 252, 255, 0.94) !important;
    border-color: #76c0e6 !important;
    box-shadow: 0 4px 14px rgba(32, 118, 178, 0.14) !important;
  }

  /* Chat Area (Full width, no squishing on mobile) */
  main,
  [class*="chat-container"],
  [class*="messages"] {
    background: transparent !important;
  }

  /* Message Cards -> Crisp Frosted Aerolog Post Boxes */
  [class*="message"],
  [class*="bubble"],
  [class*="chat-item"],
  article {
    background: linear-gradient(180deg, #ffffff 0%, #f1faff 100%) !important;
    border: 1px solid #8acae8 !important;
    border-top: 3px solid #3eb2f0 !important;
    border-radius: 10px !important;
    box-shadow: 0 3px 10px rgba(24, 108, 168, 0.1) !important;
  }

  /* User Message -> Lime Green Aerolog Accent */
  [class*="user-message"],
  [data-role="user"] {
    background: linear-gradient(180deg, #fbfff5 0%, #eefbe0 100%) !important;
    border-color: #93d654 !important;
    border-top: 3px solid #79d42c !important;
  }

  /* Composer / Input Bar */
  footer,
  [class*="composer"],
  [class*="input-bar"],
  [class*="prompt-area"] {
    background: linear-gradient(180deg, #edf9ff 0%, #d4efff 100%) !important;
    border-top: 1px solid #7ec4e8 !important;
  }

  /* Inputs, Textareas & Placeholders */
  textarea,
  input[type="text"],
  input[type="search"],
  input[type="number"],
  select {
    background: #ffffff !important;
    color: #0f2942 !important;
    -webkit-text-fill-color: #0f2942 !important;
    border: 1px solid #7ec4e8 !important;
    border-radius: 8px !important;
  }

  textarea::placeholder,
  input::placeholder {
    color: #4f7b9e !important;
    -webkit-text-fill-color: #4f7b9e !important;
    opacity: 1 !important;
  }

  /* Glossy Pill Buttons */
  button:not([data-aero-ignore]) {
    background: var(--aero-pill) !important;
    color: #0d3a5e !important;
    border: 1px solid #6cb7de !important;
    border-radius: 999px !important;
    box-shadow: 0 1px 4px rgba(28, 112, 168, 0.14), inset 0 1px 0 #ffffff !important;
  }

  button:not([data-aero-ignore]) svg {
    color: #0d3a5e !important;
  }

  /* =========================================================
     AEROLOG FLOATING WIDGET DRAWER (CLOSED BY DEFAULT)
     ========================================================= */
  #${WIDGET_DRAWER_ID} {
    position: fixed;
    top: 58px;
    right: 10px;
    width: 215px;
    max-height: calc(100vh - 140px);
    overflow-y: auto;
    z-index: 99991;
    display: none;
    flex-direction: column;
    gap: 10px;
    font-family: "Segoe UI", Tahoma, sans-serif;
  }

  #${WIDGET_DRAWER_ID}.open {
    display: flex;
  }

  .aero-win {
    background: rgba(255, 255, 255, 0.96);
    border: 1px solid #5cb3e0;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 8px 20px rgba(16, 92, 148, 0.25);
  }

  .aero-win-bar {
    height: 24px;
    padding: 0 8px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 10px;
    font-weight: 700;
    color: #ffffff !important;
    text-shadow: 0 1px 2px rgba(0, 50, 90, 0.55);
    background: var(--aero-win-blue);
  }

  .aero-win-bar.green {
    background: var(--aero-win-green);
  }

  .aero-win-close {
    background: rgba(255, 255, 255, 0.25) !important;
    border: 1px solid rgba(255, 255, 255, 0.7) !important;
    color: #ffffff !important;
    border-radius: 4px !important;
    font-size: 10px;
    line-height: 1;
    padding: 2px 5px;
    cursor: pointer;
  }

  .aero-win-body {
    padding: 8px;
    font-size: 11px;
    color: #0f2942 !important;
  }

  .aero-tank {
    height: 88px;
    border-radius: 6px;
    position: relative;
    overflow: hidden;
    background: linear-gradient(180deg, #b8f2ff 0%, #4ac6f5 55%, #168bd6 85%, #8ce665 100%);
    border: 1px solid #66c4eb;
  }

  .aero-fish {
    position: absolute;
    font-size: 18px;
    animation: aeroSwim 7s ease-in-out infinite alternate;
  }

  .aero-fish.f2 {
    top: 44px;
    font-size: 14px;
    animation-duration: 5.2s;
    animation-direction: alternate-reverse;
  }

  @keyframes aeroSwim {
    0% { left: 10px; transform: scaleX(-1); }
    100% { left: 150px; transform: scaleX(1); }
  }

  /* =========================================================
     FULL DESKTOP OS OVERLAY (LANDING PAGE)
     ========================================================= */
  #${DESKTOP_ID} {
    position: fixed;
    inset: 0;
    z-index: 99995;
    display: flex;
    flex-direction: column;
    font-family: "Segoe UI", "Helvetica Neue", system-ui, sans-serif;
    color: #ffffff;
    overflow: hidden;
    background: ${
      CUSTOM_DESKTOP_BG
        ? `url("${CUSTOM_DESKTOP_BG}") center/cover no-repeat`
        : `radial-gradient(circle at 82% 20%, rgba(255,255,255,0.9) 0%, rgba(125,224,255,0.5) 14%, rgba(0,115,215,0) 32%),
           radial-gradient(circle at 25% 58%, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0) 36%),
           radial-gradient(circle at 72% 56%, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0) 34%),
           linear-gradient(180deg, #0c75e8 0%, #38a9ff 42%, #b5ecff 64%, #7be02c 65%, #37a816 100%)`
    };
  }

  #${DESKTOP_ID}.hidden {
    display: none !important;
  }

  .os-menubar {
    height: 28px;
    padding: 0 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: rgba(16, 62, 118, 0.5);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(255, 255, 255, 0.35);
    font-size: 12px;
    font-weight: 600;
    color: #ffffff !important;
    flex-shrink: 0;
  }

  .os-menu-left {
    display: flex;
    gap: 12px;
    align-items: center;
  }

  .os-workspace {
    flex: 1;
    overflow-y: auto;
    padding: 14px;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(145px, 1fr));
    gap: 12px;
    align-content: start;
  }

  .os-widget {
    background: rgba(24, 98, 168, 0.5);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.45);
    border-radius: 16px;
    padding: 12px;
    color: #ffffff !important;
    box-shadow: 0 8px 20px rgba(0, 42, 88, 0.28);
  }

  .os-weather-temp {
    font-size: 28px;
    font-weight: 300;
    line-height: 1.1;
  }

  .os-clock-big {
    font-size: 30px;
    font-weight: 800;
    text-align: center;
    padding: 8px 0;
    color: #d8fbff !important;
    text-shadow: 0 2px 10px rgba(0, 60, 120, 0.45);
  }

  .os-sticky {
    border-radius: 6px;
    padding: 10px;
    box-shadow: 0 8px 18px rgba(0, 0, 0, 0.24);
  }

  .os-sticky.yellow { background: #fff59d; }
  .os-sticky.pink { background: #f8bbd0; }

  .os-sticky textarea {
    width: 100%;
    height: 76px;
    border: none !important;
    background: transparent !important;
    box-shadow: none !important;
    resize: none;
    font-family: "Comic Sans MS", "Segoe UI", sans-serif;
    font-size: 11px;
    color: #1c3147 !important;
    -webkit-text-fill-color: #1c3147 !important;
    outline: none;
  }

  .os-miniplay {
    background: rgba(20, 42, 34, 0.74);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.35);
    border-radius: 16px;
    padding: 12px;
    text-align: center;
    color: #ffffff !important;
  }

  .os-icons-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    align-items: start;
  }

  .os-icon-btn {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    cursor: pointer;
    color: #ffffff !important;
    text-shadow: 0 1px 4px rgba(0, 0, 0, 0.85) !important;
    font-size: 11px;
    font-weight: 600;
    padding: 4px;
    border-radius: 10px !important;
  }

  .os-icon-glyph {
    width: 42px;
    height: 42px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    background: linear-gradient(180deg, rgba(255,255,255,0.88) 0%, rgba(145,220,255,0.78) 100%);
    border: 1px solid rgba(255,255,255,0.9);
    box-shadow: 0 4px 10px rgba(0, 40, 80, 0.35);
  }
`;

export function setup(ctx) {
  if (window.location.search.includes('noaero=1')) {
    console.warn('[Frutiger Aero OS] Skipped via ?noaero=1');
    return () => {};
  }

  let removeStyle = null;
  let dockHost = null;
  let desktopEl = null;
  let widgetDrawerEl = null;
  let clockTimer = null;

  const formatTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const formatDate = () => new Date().toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });

  function buildDesktopOverlay() {
    if (document.getElementById(DESKTOP_ID)) return;

    const note1 = localStorage.getItem(STORAGE_KEY_NOTE_1) || 'To Do:\n- Open Lumiverse RP\n- Update Lorebook';
    const note2 = localStorage.getItem(STORAGE_KEY_NOTE_2) || "DON'T FORGET:\n- Tap 'Open Chat' to enter Aerolog!";

    desktopEl = document.createElement('div');
    desktopEl.id = DESKTOP_ID;
    desktopEl.innerHTML = `
      <div class="os-menubar">
        <div class="os-menu-left">
          <span>🌐 Lumiverse OS</span>
          <span style="opacity:0.85;font-weight:400;">File</span>
          <span style="opacity:0.85;font-weight:400;">View</span>
        </div>
        <div id="aero-os-bar-clock">${formatDate()} ${formatTime()}</div>
      </div>

      <div class="os-workspace">
        <div class="os-widget">
          <div class="os-icons-grid">
            <button type="button" class="os-icon-btn" data-aero-ignore id="aero-launch-chat">
              <div class="os-icon-glyph">💬</div>
              <span>Open Chat</span>
            </button>
            <button type="button" class="os-icon-btn" data-aero-ignore id="aero-launch-widgets">
              <div class="os-icon-glyph">🐠</div>
              <span>Widgets</span>
            </button>
            <button type="button" class="os-icon-btn" data-aero-ignore id="aero-launch-music">
              <div class="os-icon-glyph">💿</div>
              <span>Miniplay</span>
            </button>
          </div>
        </div>

        <div class="os-widget">
          <div style="font-size:11px;opacity:0.9;">Frutiger Sky ✈</div>
          <div class="os-weather-temp">22° <span style="font-size:12px;">Mostly Sunny</span></div>
          <div class="os-clock-big" id="aero-os-big-clock">${formatTime()}</div>
        </div>

        <div class="os-sticky yellow">
          <textarea id="aero-note-1" data-aero-ignore></textarea>
        </div>

        <div class="os-sticky pink">
          <textarea id="aero-note-2" data-aero-ignore></textarea>
        </div>

        <div class="os-miniplay">
          <div style="font-size:10px;letter-spacing:1px;opacity:0.8;margin-bottom:6px;">MINIPLAY</div>
          <div style="font-size:13px;font-weight:700;">Metamorphosis (Slowed)</div>
          <div style="font-size:11px;opacity:0.75;margin-bottom:8px;">Aero Radio</div>
          <button type="button" id="aero-play-toggle" data-aero-ignore style="padding:4px 14px;border-radius:999px;border:none;background:#4cd964;color:#082b12;font-weight:700;cursor:pointer;">▶ Play</button>
        </div>
      </div>
    `;

    document.body.appendChild(desktopEl);

    const n1 = desktopEl.querySelector('#aero-note-1');
    const n2 = desktopEl.querySelector('#aero-note-2');
    n1.value = note1;
    n2.value = note2;
    n1.addEventListener('input', () => localStorage.setItem(STORAGE_KEY_NOTE_1, n1.value));
    n2.addEventListener('input', () => localStorage.setItem(STORAGE_KEY_NOTE_2, n2.value));

    desktopEl.querySelector('#aero-launch-chat').addEventListener('click', () => {
      desktopEl.classList.add('hidden');
    });

    desktopEl.querySelector('#aero-launch-widgets').addEventListener('click', () => {
      desktopEl.classList.add('hidden');
      if (widgetDrawerEl) widgetDrawerEl.classList.add('open');
    });

    let playing = false;
    const playBtn = desktopEl.querySelector('#aero-play-toggle');
    playBtn.addEventListener('click', () => {
      playing = !playing;
      playBtn.textContent = playing ? '⏸ Playing...' : '▶ Play';
    });
  }

  function buildWidgetDrawer() {
    if (document.getElementById(WIDGET_DRAWER_ID)) return;

    widgetDrawerEl = document.createElement('div');
    widgetDrawerEl.id = WIDGET_DRAWER_ID;
    widgetDrawerEl.innerHTML = `
      <div class="aero-win">
        <div class="aero-win-bar">
          <span>MY AQUARIUM</span>
          <button type="button" class="aero-win-close" data-aero-ignore id="aero-close-widgets">×</button>
        </div>
        <div class="aero-win-body">
          <div class="aero-tank">
            <div class="aero-fish" style="top:14px;">🐠</div>
            <div class="aero-fish f2">🐡</div>
          </div>
        </div>
      </div>

      <div class="aero-win">
        <div class="aero-win-bar green">
          <span>QUICK NOTE</span>
          <span style="font-size:10px;opacity:0.9;">aerolog.</span>
        </div>
        <div class="aero-win-body" style="background:#f9ffe6;">
          Tap <b>×</b> above or the <b>🐠</b> button on the floating pill to hide this drawer.
        </div>
      </div>
    `;
    document.body.appendChild(widgetDrawerEl);

    widgetDrawerEl.querySelector('#aero-close-widgets').addEventListener('click', () => {
      widgetDrawerEl.classList.remove('open');
    });
  }

  function startClock() {
    if (clockTimer) clearInterval(clockTimer);
    clockTimer = setInterval(() => {
      const barClock = document.getElementById('aero-os-bar-clock');
      const bigClock = document.getElementById('aero-os-big-clock');
      if (barClock) barClock.textContent = `${formatDate()} ${formatTime()}`;
      if (bigClock) bigClock.textContent = formatTime();
    }, 10000);
  }

  function applyAero() {
    if (!removeStyle) {
      removeStyle = ctx.dom.addStyle(AEROLOG_CSS);
    }
    buildWidgetDrawer();
    buildDesktopOverlay();
    startClock();
  }

  function stripAero() {
    if (typeof removeStyle === 'function') {
      removeStyle();
      removeStyle = null;
    }
    if (clockTimer) {
      clearInterval(clockTimer);
      clockTimer = null;
    }
    [DESKTOP_ID, WIDGET_DRAWER_ID].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.remove();
    });
    desktopEl = null;
    widgetDrawerEl = null;
  }

  function killAero(reason = 'Manual kill switch') {
    console.warn(`[Frutiger Aero OS] Killed: ${reason}`);
    stripAero();
    try { localStorage.setItem(STORAGE_KEY_KILLED, 'true'); } catch (_) {}
  }

  // Isolated Shadow DOM Floating Pill (Desktop + Widgets + Kill Switch)
  // Positioned above the composer bar so it never blocks the Send button
  function mountAeroDock(isKilledInitially) {
    const existing = document.getElementById(DOCK_HOST_ID);
    if (existing) existing.remove();

    dockHost = document.createElement('div');
    dockHost.id = DOCK_HOST_ID;
    dockHost.style.cssText = 'position:fixed;bottom:92px;right:10px;z-index:2147483647;pointer-events:auto;';

    const shadow = dockHost.attachShadow({ mode: 'open' });
    const wrap = document.createElement('div');
    wrap.style.cssText = [
      'display:flex',
      'align-items:center',
      'gap:5px',
      'padding:4px 6px',
      'border-radius:999px',
      'background:rgba(15, 41, 66, 0.85)',
      'border:1px solid rgba(255,255,255,0.75)',
      'box-shadow:0 4px 14px rgba(0,0,0,0.35)',
      'font-family:system-ui,-apple-system,sans-serif'
    ].join(';');

    const btnBase = [
      'all:initial',
      'font-family:system-ui,-apple-system,sans-serif',
      'font-size:11px',
      'font-weight:700',
      'padding:4px 8px',
      'border-radius:999px',
      'cursor:pointer',
      'user-select:none',
      'color:#ffffff'
    ].join(';');

    const deskBtn = document.createElement('button');
    deskBtn.textContent = '🖥';
    deskBtn.title = 'Toggle Desktop OS';
    deskBtn.style.cssText = `${btnBase};background:#1ea7fd;`;

    const widBtn = document.createElement('button');
    widBtn.textContent = '🐠';
    widBtn.title = 'Toggle Aerolog Widgets';
    widBtn.style.cssText = `${btnBase};background:#27ae60;`;

    const killBtn = document.createElement('button');
    killBtn.style.cssText = btnBase;

    let killed = isKilledInitially;

    function syncUI() {
      deskBtn.style.display = killed ? 'none' : 'inline-block';
      widBtn.style.display = killed ? 'none' : 'inline-block';
      killBtn.textContent = killed ? 'Aero: OFF' : 'Kill';
      killBtn.style.background = killed ? '#1ea7fd' : '#d92626';
    }

    syncUI();

    deskBtn.addEventListener('click', () => {
      if (desktopEl) desktopEl.classList.toggle('hidden');
    });

    widBtn.addEventListener('click', () => {
      if (widgetDrawerEl) widgetDrawerEl.classList.toggle('open');
    });

    killBtn.addEventListener('click', () => {
      killed = !killed;
      if (killed) {
        killAero('Manual panic button');
      } else {
        try { localStorage.removeItem(STORAGE_KEY_KILLED); } catch (_) {}
        try {
          applyAero();
        } catch (err) {
          killed = true;
          killAero(`Restore failed: ${err.message}`);
        }
      }
      syncUI();
    });

    wrap.append(deskBtn, widBtn, killBtn);
    shadow.appendChild(wrap);
    document.body.appendChild(dockHost);
  }

  try {
    const isKilled = localStorage.getItem(STORAGE_KEY_KILLED) === 'true';
    mountAeroDock(isKilled);
    if (!isKilled) {
      applyAero();
    }
  } catch (err) {
    killAero(`Boot error: ${err.message}`);
    try { mountAeroDock(true); } catch (_) {}
  }

  return () => {
    stripAero();
    if (dockHost) {
      dockHost.remove();
      dockHost = null;
    }
    if (ctx?.dom?.cleanup) {
      ctx.dom.cleanup();
    }
  };
}
