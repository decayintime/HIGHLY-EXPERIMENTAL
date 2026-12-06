const STORAGE_KEY_KILLED = 'lumiverse_aero_killed';
const STORAGE_KEY_NOTE_1 = 'lumiverse_aero_note_1';
const STORAGE_KEY_NOTE_2 = 'lumiverse_aero_note_2';
const DOCK_HOST_ID = 'spindle-aero-dock-host';
const DESKTOP_ID = 'spindle-aero-desktop';
const WIDGET_DRAWER_ID = 'spindle-aerolog-widgets';

// Optional: Paste a direct Filegarden/image URL for the Desktop wallpaper.
// Leave empty ("") for the built-in Frutiger Aero sky + clouds + grass gradient.
const CUSTOM_DESKTOP_BG = '';

const AERO_CSS = `
  /* =========================================================
     1. SURGICAL AEROLOG CHAT THEME (NO BROKEN NUKE SELECTORS)
     ========================================================= */
  :root {
    --lumiverse-primary: #1ea7fd;
    --lumiverse-primary-hover: #0086e0;
    --aero-win-blue: linear-gradient(180deg, #a8e4ff 0%, #4cb8f4 49%, #279be3 51%, #72d4ff 100%);
    --aero-win-green: linear-gradient(180deg, #c6f786 0%, #83db35 49%, #67c41d 51%, #a4eb5c 100%);
  }

  /* Soft Frutiger Aero Sky Backdrop */
  html,
  body {
    font-family: "Segoe UI", "Tahoma", system-ui, -apple-system, sans-serif !important;
    background:
      radial-gradient(circle at 15% 12%, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0) 35%),
      radial-gradient(circle at 85% 20%, rgba(160, 255, 224, 0.5) 0%, rgba(160, 255, 224, 0) 40%),
      linear-gradient(180deg, #cdeeff 0%, #eaf9ff 52%, #d8f8ee 100%) !important;
    background-attachment: fixed !important;
  }

  /* Make main app shell transparent so the Aero sky shows through cleanly */
  #root,
  #app,
  main {
    background: transparent !important;
  }

  /* Glossy Aero Message Cards (Does NOT override custom HTML cards inside messages) */
  article,
  [data-role="assistant"],
  [data-role="user"] {
    background: rgba(255, 255, 255, 0.88) !important;
    border: 1px solid rgba(90, 178, 228, 0.65) !important;
    border-top: 3px solid #3eb2f0 !important;
    border-radius: 12px !important;
    box-shadow: 0 4px 14px rgba(18, 96, 152, 0.12), inset 0 1px 0 #ffffff !important;
    color: #102a42 !important;
  }

  [data-role="user"] {
    background: rgba(244, 255, 232, 0.92) !important;
    border-color: rgba(132, 208, 72, 0.65) !important;
    border-top: 3px solid #79d42c !important;
  }

  /* Inputs & Textareas */
  textarea,
  input[type="text"],
  input[type="search"] {
    background: rgba(255, 255, 255, 0.95) !important;
    color: #102a42 !important;
    -webkit-text-fill-color: #102a42 !important;
    border: 1px solid #6ebce6 !important;
    border-radius: 10px !important;
    box-shadow: inset 0 2px 4px rgba(18, 96, 152, 0.1) !important;
  }

  textarea::placeholder,
  input::placeholder {
    color: #547e9e !important;
    -webkit-text-fill-color: #547e9e !important;
    opacity: 1 !important;
  }

  /* =========================================================
     2. AEROLOG FLOATING WIDGET DRAWER (CLOSED BY DEFAULT)
     ========================================================= */
  #${WIDGET_DRAWER_ID} {
    position: fixed;
    top: 46px;
    right: 8px;
    width: 210px;
    z-index: 99991;
    display: none;
    flex-direction: column;
    gap: 10px;
    font-family: "Segoe UI", Tahoma, sans-serif;
  }

  #${WIDGET_DRAWER_ID}.open {
    display: flex;
  }

  #${WIDGET_DRAWER_ID} .aero-win {
    background: rgba(255, 255, 255, 0.96);
    border: 1px solid #5cb3e0;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 8px 20px rgba(16, 92, 148, 0.25);
  }

  #${WIDGET_DRAWER_ID} .aero-win-bar {
    height: 24px;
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

  #${WIDGET_DRAWER_ID} .aero-win-bar.green {
    background: var(--aero-win-green);
  }

  #${WIDGET_DRAWER_ID} .aero-win-close {
    background: rgba(255, 255, 255, 0.25);
    border: 1px solid rgba(255, 255, 255, 0.75);
    color: #ffffff;
    border-radius: 4px;
    font-size: 11px;
    line-height: 1;
    padding: 1px 5px;
    cursor: pointer;
  }

  #${WIDGET_DRAWER_ID} .aero-win-body {
    padding: 8px;
    font-size: 11px;
    color: #102a42;
  }

  #${WIDGET_DRAWER_ID} .aero-tank {
    height: 86px;
    border-radius: 6px;
    position: relative;
    overflow: hidden;
    background: linear-gradient(180deg, #b8f2ff 0%, #4ac6f5 55%, #168bd6 85%, #8ce665 100%);
    border: 1px solid #66c4eb;
  }

  #${WIDGET_DRAWER_ID} .aero-fish {
    position: absolute;
    font-size: 18px;
    animation: aeroSwim 7s ease-in-out infinite alternate;
  }

  #${WIDGET_DRAWER_ID} .aero-fish.f2 {
    top: 44px;
    font-size: 14px;
    animation-duration: 5.2s;
    animation-direction: alternate-reverse;
  }

  @keyframes aeroSwim {
    0% { left: 10px; transform: scaleX(-1); }
    100% { left: 145px; transform: scaleX(1); }
  }

  /* =========================================================
     3. FULL FRUTIGER AERO DESKTOP OS (STRICTLY SCOPED)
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
        : `radial-gradient(circle at 82% 20%, rgba(255,255,255,0.92) 0%, rgba(125,224,255,0.5) 14%, rgba(0,115,215,0) 32%),
           radial-gradient(circle at 25% 58%, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0) 36%),
           radial-gradient(circle at 72% 56%, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0) 34%),
           linear-gradient(180deg, #0c75e8 0%, #38a9ff 42%, #b5ecff 64%, #7be02c 65%, #37a816 100%)`
    };
  }

  #${DESKTOP_ID}.hidden {
    display: none !important;
  }

  #${DESKTOP_ID} .os-menubar {
    height: 30px;
    padding: 0 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: linear-gradient(180deg, rgba(20, 78, 145, 0.72) 0%, rgba(10, 48, 96, 0.78) 100%);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(255, 255, 255, 0.4);
    font-size: 12px;
    font-weight: 600;
    color: #ffffff;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.45);
    flex-shrink: 0;
  }

  #${DESKTOP_ID} .os-menu-left {
    display: flex;
    gap: 12px;
    align-items: center;
    color: #ffffff;
  }

  #${DESKTOP_ID} .os-workspace {
    flex: 1;
    overflow-y: auto;
    padding: 14px;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 12px;
    align-content: start;
    position: relative;
  }

  #${DESKTOP_ID} .os-widget {
    background: linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(16, 86, 156, 0.58) 100%);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.55);
    border-radius: 16px;
    padding: 12px;
    color: #ffffff;
    box-shadow: 0 8px 20px rgba(0, 42, 88, 0.28), inset 0 1px 0 rgba(255,255,255,0.65);
  }

  #${DESKTOP_ID} .os-weather-temp {
    font-size: 28px;
    font-weight: 300;
    line-height: 1.1;
    color: #ffffff;
    text-shadow: 0 2px 6px rgba(0, 40, 80, 0.35);
  }

  #${DESKTOP_ID} .os-clock-big {
    font-size: 28px;
    font-weight: 800;
    text-align: center;
    padding: 8px 0 2px;
    color: #e2fcff;
    text-shadow: 0 2px 10px rgba(0, 50, 100, 0.5);
  }

  #${DESKTOP_ID} .os-sticky {
    border-radius: 6px;
    padding: 10px;
    box-shadow: 0 8px 18px rgba(0, 0, 0, 0.24);
  }

  #${DESKTOP_ID} .os-sticky.yellow { background: #fff59d; }
  #${DESKTOP_ID} .os-sticky.pink { background: #f8bbd0; }

  #${DESKTOP_ID} .os-sticky textarea {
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

  #${DESKTOP_ID} .os-miniplay {
    background: linear-gradient(180deg, rgba(28, 56, 46, 0.84) 0%, rgba(12, 28, 22, 0.88) 100%);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.45);
    border-radius: 16px;
    padding: 12px;
    text-align: center;
    color: #ffffff;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
  }

  #${DESKTOP_ID} .os-icons-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    align-items: start;
  }

  #${DESKTOP_ID} .os-icon-btn {
    background: transparent;
    border: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    cursor: pointer;
    color: #ffffff;
    text-shadow: 0 1px 4px rgba(0, 0, 0, 0.85);
    font-size: 11px;
    font-weight: 700;
    padding: 4px;
    border-radius: 10px;
  }

  #${DESKTOP_ID} .os-icon-btn:active {
    background: rgba(255, 255, 255, 0.22);
  }

  #${DESKTOP_ID} .os-icon-glyph {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    background: linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(160,226,255,0.82) 50%, rgba(110,198,248,0.88) 100%);
    border: 1px solid rgba(255,255,255,0.95);
    box-shadow: 0 4px 10px rgba(0, 40, 80, 0.35), inset 0 1px 0 #ffffff;
  }

  /* =========================================================
     4. CHARACTERS FOLDER WINDOW (ON DESKTOP)
     ========================================================= */
  #${DESKTOP_ID} .os-folder-modal {
    position: fixed;
    inset: 44px 14px 20px 14px;
    z-index: 99998;
    display: none;
    flex-direction: column;
    background: rgba(242, 251, 255, 0.96);
    border: 1px solid #3c9ad6;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 16px 40px rgba(0, 38, 78, 0.45);
    color: #102a42;
  }

  #${DESKTOP_ID} .os-folder-modal.open {
    display: flex;
  }

  #${DESKTOP_ID} .os-folder-bar {
    height: 32px;
    padding: 0 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: var(--aero-win-blue);
    color: #ffffff;
    font-size: 12px;
    font-weight: 700;
    text-shadow: 0 1px 2px rgba(0, 45, 90, 0.55);
  }

  #${DESKTOP_ID} .os-folder-body {
    padding: 14px;
    flex: 1;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  #${DESKTOP_ID} .os-folder-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px;
    border-radius: 10px;
    background: linear-gradient(180deg, #ffffff 0%, #e6f6ff 100%);
    border: 1px solid #8acae8;
    color: #0e3454;
    font-weight: 700;
    font-size: 13px;
    cursor: pointer;
    text-align: left;
    box-shadow: 0 2px 6px rgba(20, 100, 160, 0.12);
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

  // Helper: Trigger Lumiverse's native Home / Characters view
  function openLumiverseCharacters() {
    if (desktopEl) desktopEl.classList.add('hidden');

    // Try clicking Lumiverse's native Home button if present, otherwise navigate to root
    const homeBtn =
      document.querySelector('button[title*="Home" i], button[aria-label*="Home" i], a[href="/"]') ||
      document.querySelector('button svg[class*="home" i]')?.closest('button');

    if (homeBtn) {
      homeBtn.click();
    } else if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  }

  function buildDesktopOverlay() {
    if (document.getElementById(DESKTOP_ID)) return;

    const note1 = localStorage.getItem(STORAGE_KEY_NOTE_1) || 'To Do:\n- Open Characters folder\n- Update Lorebook';
    const note2 = localStorage.getItem(STORAGE_KEY_NOTE_2) || "DON'T FORGET:\n- Tap Characters folder to browse bots!";

    desktopEl = document.createElement('div');
    desktopEl.id = DESKTOP_ID;
    desktopEl.innerHTML = `
      <div class="os-menubar">
        <div class="os-menu-left">
          <span>🌐 Lumiverse OS</span>
          <span style="opacity:0.85;font-weight:400;">Finder</span>
          <span style="opacity:0.85;font-weight:400;">File</span>
        </div>
        <div id="aero-os-bar-clock">${formatDate()} ${formatTime()}</div>
      </div>

      <div class="os-workspace">
        <div class="os-widget">
          <div class="os-icons-grid">
            <button type="button" class="os-icon-btn" id="aero-open-folder">
              <div class="os-icon-glyph">📁</div>
              <span>Characters</span>
            </button>
            <button type="button" class="os-icon-btn" id="aero-resume-chat">
              <div class="os-icon-glyph">💬</div>
              <span>Active Chat</span>
            </button>
            <button type="button" class="os-icon-btn" id="aero-launch-widgets">
              <div class="os-icon-glyph">🐠</div>
              <span>Aquarium</span>
            </button>
          </div>
        </div>

        <div class="os-widget">
          <div style="font-size:11px;opacity:0.95;">Frutiger Sky ✈</div>
          <div class="os-weather-temp">22° <span style="font-size:12px;">Mostly Sunny</span></div>
          <div class="os-clock-big" id="aero-os-big-clock">${formatTime()}</div>
        </div>

        <div class="os-sticky yellow">
          <textarea id="aero-note-1"></textarea>
        </div>

        <div class="os-sticky pink">
          <textarea id="aero-note-2"></textarea>
        </div>

        <div class="os-miniplay">
          <div style="font-size:10px;letter-spacing:1px;opacity:0.8;margin-bottom:6px;">MINIPLAY</div>
          <div style="font-size:13px;font-weight:700;">Metamorphosis (Slowed)</div>
          <div style="font-size:11px;opacity:0.8;margin-bottom:8px;">Aero Radio</div>
          <button type="button" id="aero-play-toggle" style="padding:5px 16px;border-radius:999px;border:none;background:#4cd964;color:#062910;font-weight:700;cursor:pointer;">▶ Play</button>
        </div>
      </div>

      <!-- Characters Folder Window -->
      <div class="os-folder-modal" id="aero-chars-folder">
        <div class="os-folder-bar">
          <span>📁 C:\\Lumiverse\\Characters</span>
          <button type="button" id="aero-close-folder" style="background:rgba(255,255,255,0.25);border:1px solid #fff;color:#fff;border-radius:4px;padding:1px 7px;cursor:pointer;font-weight:700;">×</button>
        </div>
        <div class="os-folder-body">
          <div style="font-size:11px;color:#3d6b8e;">Choose where to jump into Lumiverse:</div>
          <button type="button" class="os-folder-item" id="aero-go-library">
            <span style="font-size:22px;">🗂️</span>
            <div>
              <div>Browse Character Library</div>
              <div style="font-size:11px;font-weight:400;color:#4a7699;">Opens Lumiverse Home / Character cards</div>
            </div>
          </button>
          <button type="button" class="os-folder-item" id="aero-go-current">
            <span style="font-size:22px;">💬</span>
            <div>
              <div>Resume Current RP Chat</div>
              <div style="font-size:11px;font-weight:400;color:#4a7699;">Returns straight to your active conversation</div>
            </div>
          </button>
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

    const folderModal = desktopEl.querySelector('#aero-chars-folder');
    desktopEl.querySelector('#aero-open-folder').addEventListener('click', () => {
      folderModal.classList.add('open');
    });
    desktopEl.querySelector('#aero-close-folder').addEventListener('click', () => {
      folderModal.classList.remove('open');
    });

    desktopEl.querySelector('#aero-go-library').addEventListener('click', () => {
      folderModal.classList.remove('open');
      openLumiverseCharacters();
    });

    desktopEl.querySelector('#aero-go-current').addEventListener('click', () => {
      folderModal.classList.remove('open');
      desktopEl.classList.add('hidden');
    });

    desktopEl.querySelector('#aero-resume-chat').addEventListener('click', () => {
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
          <button type="button" class="aero-win-close" id="aero-close-widgets">×</button>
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
          Tap <b>×</b> above or <b>🐠</b> on the top-right pill to hide this drawer.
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
      removeStyle = ctx.dom.addStyle(AERO_CSS);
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

  // Isolated Shadow DOM Floating Pill (Top-Right so it never blocks Send/Scroll buttons)
  function mountAeroDock(isKilledInitially) {
    const existing = document.getElementById(DOCK_HOST_ID);
    if (existing) existing.remove();

    dockHost = document.createElement('div');
    dockHost.id = DOCK_HOST_ID;
    dockHost.style.cssText = 'position:fixed;top:8px;right:8px;z-index:2147483647;pointer-events:auto;';

    const shadow = dockHost.attachShadow({ mode: 'open' });
    const wrap = document.createElement('div');
    wrap.style.cssText = [
      'display:flex',
      'align-items:center',
      'gap:4px',
      'padding:3px 5px',
      'border-radius:999px',
      'background:rgba(12, 34, 58, 0.82)',
      'border:1px solid rgba(255,255,255,0.7)',
      'box-shadow:0 3px 10px rgba(0,0,0,0.35)',
      'font-family:system-ui,-apple-system,sans-serif'
    ].join(';');

    const btnBase = [
      'all:initial',
      'font-family:system-ui,-apple-system,sans-serif',
      'font-size:11px',
      'font-weight:700',
      'padding:3px 7px',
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
    widBtn.title = 'Toggle Aquarium & Note';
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
