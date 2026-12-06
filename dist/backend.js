const AERO_THEME_VARS = {
  '--lumiverse-primary': '#1ea7fd',
  '--lumiverse-primary-hover': '#0086e0',
  '--lumiverse-bg': '#bfeaff',
  '--lumiverse-surface': 'rgba(235, 248, 255, 0.82)',
  '--lumiverse-border': 'rgba(16, 78, 128, 0.45)',
  '--lumiverse-text': '#0b2239',
  '--lumiverse-text-muted': '#2c5270'
};

function applyNativeTheme() {
  try {
    if (typeof spindle !== 'undefined' && spindle?.theme?.apply) {
      spindle.theme.apply(AERO_THEME_VARS);
    }
  } catch (err) {
    console.warn('[Frutiger Aero Backend] theme.apply failed:', err);
  }
}

function clearNativeTheme() {
  try {
    if (typeof spindle !== 'undefined' && spindle?.theme?.clear) {
      spindle.theme.clear();
    }
  } catch (err) {
    console.warn('[Frutiger Aero Backend] theme.clear failed:', err);
  }
}

export function activate() {
  applyNativeTheme();

  // Listen for kill/restore signals from frontend.js
  if (typeof spindle !== 'undefined' && spindle?.ipc?.on) {
    spindle.ipc.on('aero:state', (payload) => {
      if (payload?.killed) {
        clearNativeTheme();
      } else {
        applyNativeTheme();
      }
    });
  }
}

export function deactivate() {
  clearNativeTheme();
}
