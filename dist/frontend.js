const STORAGE_KEY = 'lumiverse_aero_killed';
const KILL_HOST_ID = 'spindle-frutiger-aero-kill-host';

// Optional: Paste a direct wallpaper URL (e.g. Filegarden).
// Leave empty ("") for the built-in CSS Frutiger Aero sky/aurora gradient.
const CUSTOM_WALLPAPER_URL = '';

const AERO_CSS = `
  /* =========================================
     FRUTIGER AERO (VISTA / WIN 7) OVERHAUL
     ========================================= */
  :root {
    /* Native Lumiverse Variable Overrides */
    --lumiverse-primary: #1ea7fd;
    --lumiverse-primary-hover: #0086e0;
    --lumiverse-bg: #bfeaff;
    --lumiverse-surface: rgba(235, 248, 255, 0.82);
    --lumiverse-border: rgba(16, 78, 128, 0.45);
    --lumiverse-text: #0b2239;
    --lumiverse-text-muted: #2c5270;

    /* Aero Tokens */
    --aero-border-outer: rgba(16, 78, 128, 0.55);
    --aero-border-inner: rgba(255, 255, 255, 0.88);
    --aero-text: #0b2239;
    --aero-shadow: 0 8px 24px rgba(0, 48, 96, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.9);
    --aero-gloss-btn: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.92) 0%,
      rgba(204, 236, 255, 0.85) 48%,
      rgba(126, 200, 250, 0.9) 51%,
      rgba(176, 230, 255, 0.95) 100%
    );
    --aero-gloss-btn-hover: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.98) 0%,
      rgba(220, 246, 255, 0.95) 48%,
      rgba(72, 184, 255, 0.95) 51%,
      rgba(145, 224, 255, 1) 100%
    );
  }

  /* Sky / Aurora Backdrop */
  body,
  #root,
  #app,
  [class*="app-container"],
  [class*="layout"] {
    font-family: "Segoe UI", "Frutiger", "Tahoma", system-ui, -apple-system, sans-serif !important;
    color: var(--aero-text) !important;
    background: ${
      CUSTOM_WALLPAPER_URL
        ? `url("${CUSTOM_WALLPAPER_URL}") center/cover fixed no-repeat`
        : `radial-gradient(circle at 18% 15%, rgba(255, 255, 255, 0.75) 0%, rgba(255, 255, 255, 0) 38%),
           radial-gradient(circle at 85% 22%, rgba(120, 255, 214, 0.55) 0%, rgba(120, 255, 214, 0) 42%),
           radial-gradient(circle at 50% 105%, rgba(86, 214, 98, 0.7) 0%, rgba(20, 148, 224, 0) 55%),
           linear-gradient(165deg, #1b9cfc 0%, #63d2ff 42%, #b8f2ff 74%, #57d163 100%)`
    } !important;
    background-attachment: fixed !important;
  }

  /* Headers, Drawer, Modals & Panels (Aero Glass Blur) */
  header,
  nav,
  aside,
  [class*="header"],
  [class*="sidebar"],
  [class*="drawer"],
  [class*="modal"],
  [class*="panel"] {
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.78) 0%,
      rgba(218, 242, 255, 0.65) 50%,
      rgba(190, 230, 252, 0.72) 100%
    ) !important;
    backdrop-filter: blur(12px) saturate(165%) !important;
    -webkit-backdrop-filter: blur(12px) saturate(165%) !important;
    border: 1px solid var(--aero-border-outer) !important;
    box-shadow: var(--aero-shadow) !important;
    color: var(--aero-text) !important;
  }

  /* Chat Area */
  main,
  [class*="chat-container"],
  [class*="messages"] {
    background: transparent !important;
  }

  /* Message Cards (Lightweight glass without per-bubble blur for smooth mobile FPS) */
  [class*="message"],
  [class*="bubble"],
  [class*="chat-item"],
  article {
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.88) 0%,
      rgba(235, 248, 255, 0.82) 100%
    ) !important;
    border: 1px solid rgba(58, 142, 206, 0.45) !important;
    border-radius: 12px !important;
    box-shadow:
      0 4px 14px rgba(0, 62, 118, 0.14),
      inset 0 1px 0 rgba(255, 255, 255, 0.95) !important;
    color: var(--aero-text) !important;
  }

  /* User Message Accent */
  [class*="user-message"],
  [data-role="user"] {
    background: linear-gradient(
      180deg,
      rgba(232, 252, 255, 0.92) 0%,
      rgba(196, 238, 255, 0.88) 100%
    ) !important;
    border-color: rgba(24, 134, 214, 0.55) !important;
  }

  /* Composer / Input Area */
  footer,
  [class*="composer"],
  [class*="input-bar"],
  [class*="prompt-area"] {
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.82) 0%,
      rgba(208, 238, 255, 0.78) 100%
    ) !important;
    backdrop-filter: blur(10px) saturate(150%) !important;
    -webkit-backdrop-filter: blur(10px) saturate(150%) !important;
    border-top: 1px solid var(--aero-border-inner) !important;
    box-shadow: 0 -4px 18px rgba(0, 68, 128, 0.16) !important;
  }

  /* Inputs & Textareas */
  textarea,
  input[type="text"],
  input[type="search"],
  select {
    background: rgba(255, 255, 255, 0.92) !important;
    color: var(--aero-text) !important;
    border: 1px solid #6baed6 !important;
    border-radius: 8px !important;
    box-shadow: inset 0 2px 4px rgba(0, 60, 110, 0.12) !important;
  }

  textarea:focus,
  input:focus {
    outline: none !important;
    border-color: #1ea7fd !important;
    box-shadow:
      0 0 0 3px rgba(30, 167, 253, 0.35),
      inset 0 1px 3px rgba(0, 60, 110, 0.1) !important;
  }

  /* Glossy Vista/7 Buttons */
  button:not([data-aero-ignore]) {
    background: var(--aero-gloss-btn) !important;
    color: #093052 !important;
    border: 1px solid #3c8dbc !important;
    border-radius: 7px !important;
    box-shadow:
      0 2px 6px rgba(0, 64, 120, 0.18),
      inset 0 1px 0 rgba(255, 255, 255, 0.95) !important;
    text-shadow: 0 1px 0 rgba(255, 255, 255, 0.85) !important;
    transition: filter 0.15s ease, box-shadow 0.15s ease !important;
  }

  button:not([data-aero-ignore]):hover {
    background: var(--aero-gloss-btn-hover) !important;
    box-shadow:
      0 0 10px rgba(40, 180, 255, 0.65),
      inset 0 1px 0 rgba(255, 255, 255, 1) !important;
  }

  button:not([data-aero-ignore]):active {
    filter: brightness(0.94) !important;
    transform: translateY(1px) !important;
  }

  /* Code Blocks */
  pre,
  code {
    background: rgba(12, 36, 58, 0.88) !important;
    color: #e6f7ff !important;
    border: 1px solid rgba(110, 200, 255, 0.4) !important;
    border-radius: 8px !important;
  }

  /* Aqua Scrollbar */
  ::-webkit-scrollbar {
    width: 9px;
    height: 9px;
  }
  ::-webkit-scrollbar-track {
    background: rgba(220, 242, 255, 0.5);
  }
  ::-webkit-scrollbar-thumb {
    background: linear-gradient(90deg, #8ad4ff, #3da9f5, #8ad4ff);
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.7);
  }
`;

export function setup(ctx) {
  // 1. URL Escape Hatch (?noaero=1)
  if (window.location.search.includes('noaero=1')) {
    console.warn('[Frutiger Aero] Bypassed via ?noaero=1');
    return () => {};
  }

  let removeStyle = null;
  let killHost = null;

  function applyAero() {
    if (!removeStyle) {
      removeStyle = ctx.dom.addStyle(AERO_CSS);
    }
  }

  function stripAero() {
    if (typeof removeStyle === 'function') {
      removeStyle();
      removeStyle = null;
    }
  }

  function killAero(reason = 'Manual kill switch') {
    console.warn(`[Frutiger Aero] Killed: ${reason}`);
    stripAero();
    try {
      localStorage.setItem(STORAGE_KEY, 'true');
    } catch (_) {}
  }

  // 2. Isolated Shadow DOM Kill Switch
  function mountKillSwitch(isKilledInitially) {
    const existing = document.getElementById(KILL_HOST_ID);
    if (existing) existing.remove();

    killHost = document.createElement('div');
    killHost.id = KILL_HOST_ID;
    killHost.style.cssText = [
      'position: fixed',
      'bottom: 14px',
      'right: 14px',
      'z-index: 2147483647',
      'pointer-events: auto'
    ].join(';');

    const shadow = killHost.attachShadow({ mode: 'open' });
    const btn = document.createElement('button');
    btn.type = 'button';

    function renderBtn(killed) {
      btn.textContent = killed ? 'Aero: OFF (Restore)' : 'Kill Aero';
      btn.title = killed
        ? 'Re-enable Frutiger Aero UI'
        : 'Emergency Kill Switch: Disable Frutiger Aero immediately';

      btn.style.cssText = [
        'all: initial',
        'font-family: system-ui, -apple-system, sans-serif',
        'font-size: 11px',
        'font-weight: 700',
        'padding: 7px 11px',
        'border-radius: 999px',
        'cursor: pointer',
        'user-select: none',
        'box-shadow: 0 4px 12px rgba(0,0,0,0.35)',
        'border: 1px solid rgba(255,255,255,0.85)',
        killed
          ? 'background: #1ea7fd; color: #ffffff;'
          : 'background: #d92626; color: #ffffff;'
      ].join(';');
    }

    let killed = isKilledInitially;
    renderBtn(killed);

    btn.addEventListener('click', () => {
      killed = !killed;
      if (killed) {
        killAero('Manual panic button');
      } else {
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch (_) {}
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

  // 3. Safe Boot with Auto-Rollback
  try {
    const isKilled = localStorage.getItem(STORAGE_KEY) === 'true';
    mountKillSwitch(isKilled);
    if (!isKilled) {
      applyAero();
    }
  } catch (err) {
    killAero(`Boot error: ${err.message}`);
    try {
      mountKillSwitch(true);
    } catch (_) {}
  }

  // 4. Spindle Teardown Hook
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
