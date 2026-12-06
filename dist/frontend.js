const STORAGE_KEY_KILLED = 'lumiverse_aero_killed';
const STORAGE_KEY_NOTE_1 = 'lumiverse_aero_note_1';
const STORAGE_KEY_NOTE_2 = 'lumiverse_aero_note_2';
const KILL_HOST_ID = 'spindle-aero-kill-host';
const DESKTOP_ID = 'spindle-aero-desktop';
const AEROLOG_BAR_ID = 'spindle-aerolog-topbar';
const WIDGET_DRAWER_ID = 'spindle-aerolog-widgets';

// Optional: Paste your own direct Filegarden/image URL for the Desktop wallpaper.
// Leave empty ("") to use the built-in CSS Frutiger Aero sky + grass + globe scene.
const CUSTOM_DESKTOP_BG = '';

const AEROLOG_CSS = `
  /* =========================================================
     AEROLOG CHAT VIEW (FRUTIGER AERO PORTAL OVERHAUL)
     ========================================================= */
  :root {
    --lumiverse-primary: #1ea7fd;
    --lumiverse-primary-hover: #0086e0;
    --lumiverse-bg: #e4f7ff;
    --lumiverse-surface: rgba(255, 255, 255, 0.9);
    --lumiverse-border: #7ec4e8;
    --lumiverse-text: #16324a;
    --lumiverse-text-muted: #4b7496;

    --aero-win-blue: linear-gradient(180deg, #9ce0ff 0%, #4cb8f4 49%, #2ba0e6 51%, #6bd0ff 100%);
    --aero-win-green: linear-gradient(180deg, #c6f786 0%, #83db35 49%, #67c41d 51%, #a4eb5c 100%);
    --aero-pill: linear-gradient(180deg, #ffffff 0%, #e4f5ff 50%, #c8ebff 52%, #eefaff 100%);
  }

  /* Soft Icy Aerolog Background */
  body,
  #root,
  #app,
  [class*="app-container"],
  [class*="layout"] {
    font-family: "Segoe UI", "Tahoma", "Verdana", system-ui, sans-serif !important;
    color: var(--lumiverse-text) !important;
    background:
      radial-gradient(circle at 12% 14%, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0) 32%),
      radial-gradient(circle at 88% 18%, rgba(168, 255, 224, 0.55) 0%, rgba(168, 255, 224, 0) 38%),
      radial-gradient(circle at 50% 95%, rgba(154, 232, 255, 0.5) 0%, rgba(255, 255, 255, 0) 50%),
      linear-gradient(180deg, #d6f2ff 0%, #eefaff 48%, #dcf9f0 100%) !important;
    background-attachment: fixed !important;
  }

  /* Leave room for the top Aerolog Pill Nav Bar */
  body.aero-active {
    padding-top: 52px !important;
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
    background: rgba(255, 255, 255, 0.88) !important;
    backdrop-filter: blur(10px) saturate(140%) !important;
    -webkit-backdrop-filter: blur(10px) saturate(140%) !important;
    border: 1px solid #6ebce6 !important;
    border-radius: 10px !important;
    box-shadow:
      0 6px 18px rgba(32, 118, 178, 0.16),
      inset 0 1px 0 rgba(255, 255, 255, 0.95) !important;
    color: var(--lumiverse-text) !important;
  }

  /* Main Chat Area Framed Like Aerolog Center Column */
  main,
  [class*="chat-container"],
  [class*="messages"] {
    background: rgba(255, 255, 255, 0.72) !important;
    border-left: 1px solid rgba(110, 188, 230, 0.55) !important;
    border-right: 1px solid rgba(110, 188, 230, 0.55) !important;
    box-shadow: 0 0 24px rgba(56, 152, 212, 0.12) !important;
  }

  /* Message Cards -> Clean Glossy Aerolog Post Boxes */
  [class*="message"],
  [class*="bubble"],
  [class*="chat-item"],
  article {
    background: linear-gradient(180deg, #ffffff 0%, #f3fbff 100%) !important;
    border: 1px solid #8acae8 !important;
    border-top: 4px solid #4cb8f4 !important;
    border-radius: 10px !important;
    box-shadow:
      0 3px 10px rgba(24, 108, 168, 0.1),
      inset 0 1px 0 #ffffff !important;
    color: var(--lumiverse-text) !important;
  }

  /* User Message -> Lime Green Aerolog Accent */
  [class*="user-message"],
  [data-role="user"] {
    background: linear-gradient(180deg, #fbfff5 0%, #eefbe0 100%) !important;
    border-color: #93d654 !important;
    border-top: 4px solid #79d42c !important;
  }

  /* Composer / Input Bar */
  footer,
  [class*="composer"],
  [class*="input-bar"],
  [class*="prompt-area"] {
    background: linear-gradient(180deg, rgba(240, 251, 255, 0.94) 0%, rgba(212, 240, 255, 0.94) 100%) !important;
    border-top: 1px solid #7ec4e8 !important;
    box-shadow: 0 -4px 16px rgba(32, 118, 178, 0.12) !important;
  }

  textarea,
  input[type="text"],
  input[type="search"],
  select {
    background: #ffffff !important;
    color: #16324a !important;
    border: 1px solid #7ec4e8 !important;
    border-radius: 8px !important;
    box-shadow: inset 0 2px 4px rgba(32, 118, 178, 0.1) !important;
  }

  /* Glossy Pill Buttons */
  button:not([data-aero-ignore]) {
    background: var(--aero-pill) !important;
    color: #124066 !important;
    border: 1px solid #6cb7de !important;
    border-radius: 999px !important;
    box-shadow:
      0 2px 5px rgba(28, 112, 168, 0.14),
      inset 0 1px 0 #ffffff !important;
    text-shadow: 0 1px 0 rgba(255, 255, 255, 0.9) !important;
  }

  button:not([data-aero-ignore]):hover {
    filter: brightness(1.04) !important;
    box-shadow: 0 0 8px rgba(45, 174, 250, 0.5) !important;
  }

  /* =========================================================
     AEROLOG TOP PORTAL BAR & WIDGET DRAWER
     ========================================================= */
  #${AEROLOG_BAR_ID} {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 46px;
    z-index: 99990;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 10px;
    background: linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(215,243,255,0.92) 100%);
    border-bottom: 1px solid #76c0e6;
    box-shadow: 0 3px 12px rgba(24, 112, 172, 0.15);
    font-family: "Segoe UI", Tahoma, sans-serif;
    box-sizing: border-box;
  }

  .aerolog-brand {
    display: flex;
    align-items: center;
    gap: 6px;
    font-weight: 800;
    font-size: 15px;
    color: #1b88c9;
    letter-spacing: -0.3px;
  }

  .aerolog-orb {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 30%, #ffffff 0%, #6ee7ff 35%, #1698e8 78%, #0a5fa3 100%);
    box-shadow: 0 1px 4px rgba(10, 95, 163, 0.4);
  }

  .aerolog-pills {
    display: flex;
    gap: 6px;
    align-items: center;
  }

  .aerolog-pill-btn {
    padding: 4px 10px;
    font-size: 11px;
    font-weight: 700;
    border-radius: 999px;
    border: 1px solid #6ebce6;
    background: linear-gradient(180deg, #ffffff 0%, #dff4ff 49%, #bce6ff 51%, #e8f8ff 100%);
    color: #0e4a75;
    cursor: pointer;
    box-shadow: 0 1px 4px rgba(20, 100, 160, 0.16);
  }

  /* Aerolog Floating Widget Drawer */
  #${WIDGET_DRAWER_ID} {
    position: fixed;
    top: 54px;
    right: 10px;
    width: 220px;
    max-height: calc(100vh - 110px);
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
    background: rgba(255, 255, 255, 0.94);
    border: 1px solid #5cb3e0;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 6px 16px rgba(16, 92, 148, 0.22);
  }

  .aero-win-bar {
    height: 22px;
    padding: 0 8px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 10px;
    font-weight: 700;
    color: #ffffff;
    text-shadow: 0 1px 2px rgba(0, 50, 90, 0.55);
    background: var(--aero-win-blue);
  }

  .aero-win-bar.green {
    background: var(--aero-win-green);
  }

  .aero-win-dots {
    font-size: 10px;
    letter-spacing: 2px;
    opacity: 0.9;
  }

  .aero-win-body {
    padding: 8px;
    font-size: 11px;
    color: #16324a;
  }

  /* Mini Aquarium Widget */
  .aero-tank {
    height: 92px;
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
    top: 46px;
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
    background: rgba(16, 62, 118, 0.45);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(255, 255, 255, 0.35);
    font-size: 12px;
    font-weight: 600;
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
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 12px;
    align-content: start;
  }

  .os-widget {
    background: rgba(24, 98, 168, 0.48);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.45);
    border-radius: 16px;
    padding: 12px;
    box-shadow: 0 8px 20px rgba(0, 42, 88, 0.28);
  }

  .os-weather-temp {
    font-size: 28px;
    font-weight: 300;
    line-height: 1.1;
  }

  .os-clock-big {
    font-size: 32px;
    font-weight: 800;
    letter-spacing: 1px;
    text-align: center;
    padding: 10px 0;
    color: #d8fbff;
    text-shadow: 0 2px 10px rgba(0, 60, 120, 0.45);
  }

  .os-sticky {
    border-radius: 4px;
    padding: 10px;
    color: #243b55;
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
    outline: none;
  }

  .os-miniplay {
    background: rgba(20, 42, 34, 0.72);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.35);
    border-radius: 16px;
    padding: 12px;
    text-align: center;
  }

  .os-icons-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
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
    padding: 6px;
    border-radius: 10px !important;
  }

  .os-icon-btn:hover {
    background: rgba(255, 255, 255, 0.22) !important;
  }

  .os-icon-glyph {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    background: linear-gradient(180deg, rgba(255,255,255,0.85) 0%, rgba(145,220,255,0.75) 100%);
    border: 1px solid rgba(255,255,255,0.9);
    box-shadow: 0 4px 10px rgba(0, 40, 80, 0.35);
  }
`;

export function setup(ctx) {
  // 1. URL Escape Hatch (?noaero=1)
  if (window.location.search.includes('noaero=1')) {
    console.warn('[Frutiger Aero OS] Skipped via ?noaero=1');
    return () => {};
  }

  let removeStyle = null;
  let killHost = null;
  let desktopEl = null;
  let topbarEl = null;
  let widgetDrawerEl = null;
  let clockTimer = null;

  function formatTime() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  function formatDate() {
    const now = new Date();
    return now.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
  }

  function buildDesktopOverlay() {
    if (document.getElementById(DESKTOP_ID)) return;

    const note1 = localStorage.getItem(STORAGE_KEY_NOTE_1) || 'To Do:\n- Open Lumiverse RP\n- Update Lorebook\n- Stay hydrated';
    const note2 = localStorage.getItem(STORAGE_KEY_NOTE_2) || "DON'T FORGET:\n- Click 'Open Chat' icon to enter Aerolog mode!";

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
        <!-- Desktop App Icons -->
        <div class="os-widget">
          <div class="os-icons-grid">
            <button type="button" class="os-icon-btn" data-aero-ignore id="aero-launch-chat">
              <div class="os-icon-glyph">💬</div>
              <span>Open Chat</span>
            </button>
            <button type="button" class="os-icon-btn" data-aero-ignore id="aero-launch-widgets">
              <div class="os-icon-glyph">🐠</div>
              <span>Aerolog</span>
            </button>
            <button type="button" class="os-icon-btn" data-aero-ignore id="aero-launch-music">
              <div class="os-icon-glyph">💿</div>
              <span>Miniplay</span>
            </button>
          </div>
        </div>

        <!-- Weather & Live Clock -->
        <div class="os-widget">
          <div style="font-size:11px;opacity:0.9;">Frutiger Sky ✈</div>
          <div class="os-weather-temp">22° <span style="font-size:12px;">Mostly Sunny</span></div>
          <div class="os-clock-big" id="aero-os-big-clock">${formatTime()}</div>
        </div>

        <!-- Editable Yellow Sticky -->
        <div class="os-sticky yellow">
          <textarea id="aero-note-1" data-aero-ignore></textarea>
        </div>

        <!-- Editable Pink Sticky -->
        <div class="os-sticky pink">
          <textarea id="aero-note-2" data-aero-ignore></textarea>
        </div>

        <!-- Miniplay Widget -->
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

  function buildAerologChrome() {
    if (!document.getElementById(AEROLOG_BAR_ID)) {
      topbarEl = document.createElement('div');
      topbarEl.id = AEROLOG_BAR_ID;
      topbarEl.innerHTML = `
        <div class="aerolog-brand">
          <div class="aerolog-orb"></div>
          <span>aerolog.</span>
        </div>
        <div class="aerolog-pills">
          <button type="button" class="aerolog-pill-btn" data-aero-ignore id="aerolog-btn-desktop">🖥 Desktop</button>
          <button type="button" class="aerolog-pill-btn" data-aero-ignore id="aerolog-btn-widgets">🐠 Widgets</button>
        </div>
      `;
      document.body.appendChild(topbarEl);

      topbarEl.querySelector('#aerolog-btn-desktop').addEventListener('click', () => {
        if (desktopEl) desktopEl.classList.remove('hidden');
      });

      topbarEl.querySelector('#aerolog-btn-widgets').addEventListener('click', () => {
        if (widgetDrawerEl) widgetDrawerEl.classList.toggle('open');
      });
    }

    if (!document.getElementById(WIDGET_DRAWER_ID)) {
      widgetDrawerEl = document.createElement('div');
      widgetDrawerEl.id = WIDGET_DRAWER_ID;
      widgetDrawerEl.innerHTML = `
        <div class="aero-win">
          <div class="aero-win-bar">
            <span>MY AQUARIUM</span>
            <span class="aero-win-dots">- □ ×</span>
          </div>
          <div class="aero-win-body">
            <div class="aero-tank">
              <div class="aero-fish" style="top:16px;">🐠</div>
              <div class="aero-fish f2">🐡</div>
            </div>
          </div>
        </div>

        <div class="aero-win">
          <div class="aero-win-bar green">
            <span>QUICK NOTE</span>
            <span class="aero-win-dots">- □ ×</span>
          </div>
          <div class="aero-win-body" style="background:#f9ffe6;">
            Welcome to Aerolog mode! Tap <b>Desktop</b> anytime to return to your OS landing screen.
          </div>
        </div>
      `;
      document.body.appendChild(widgetDrawerEl);
    }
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
    document.body.classList.add('aero-active');
    buildAerologChrome();
    buildDesktopOverlay();
    startClock();
  }

  function stripAero() {
    if (typeof removeStyle === 'function') {
      removeStyle();
      removeStyle = null;
    }
    document.body.classList.remove('aero-active');
    if (clockTimer) {
      clearInterval(clockTimer);
      clockTimer = null;
    }
    [DESKTOP_ID, AEROLOG_BAR_ID, WIDGET_DRAWER_ID].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.remove();
    });
    desktopEl = null;
    topbarEl = null;
    widgetDrawerEl = null;
  }

  function killAero(reason = 'Manual kill switch') {
    console.warn(`[Frutiger Aero OS] Killed: ${reason}`);
    stripAero();
    try {
      localStorage.setItem(STORAGE_KEY_KILLED, 'true');
    } catch (_) {}
  }

  // Isolated Shadow DOM Panic Kill Switch (Always clickable above everything)
  function mountKillSwitch(isKilledInitially) {
    const existing = document.getElementById(KILL_HOST_ID);
    if (existing) existing.remove();

    killHost = document.createElement('div');
    killHost.id = KILL_HOST_ID;
    killHost.style.cssText = 'position:fixed;bottom:14px;right:14px;z-index:2147483647;pointer-events:auto;';

    const shadow = killHost.attachShadow({ mode: 'open' });
    const btn = document.createElement('button');
    btn.type = 'button';

    function renderBtn(killed) {
      btn.textContent = killed ? 'Aero: OFF (Restore)' : 'Kill Aero';
      btn.style.cssText = [
        'all: initial',
        'font-family: system-ui, -apple-system, sans-serif',
        'font-size: 11px',
        'font-weight: 700',
        'padding: 7px 11px',
        'border-radius: 999px',
        'cursor: pointer',
        'user-select: none',
        'box-shadow: 0 4px 12px rgba(0,0,0,0.4)',
        'border: 1px solid rgba(255,255,255,0.9)',
        killed ? 'background:#1ea7fd;color:#ffffff;' : 'background:#d92626;color:#ffffff;'
      ].join(';');
    }

    let killed = isKilledInitially;
    renderBtn(killed);

    btn.addEventListener('click', () => {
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
      renderBtn(killed);
    });

    shadow.appendChild(btn);
    document.body.appendChild(killHost);
  }

  // Safe Boot with Auto-Rollback
  try {
    const isKilled = localStorage.getItem(STORAGE_KEY_KILLED) === 'true';
    mountKillSwitch(isKilled);
    if (!isKilled) {
      applyAero();
    }
  } catch (err) {
    killAero(`Boot error: ${err.message}`);
    try { mountKillSwitch(true); } catch (_) {}
  }

  // Spindle Teardown Hook
  return () => {
    stripAero();
    if (killHost) {
      killHost.remove();
      killHost = null;
    }
    if (ctx?.dom?.cleanup) {
      ctx.dom.cleanup();
    }
  };
}
