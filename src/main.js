import { PadlesShelfApp } from '../app.js';
import { APP_VERSION } from './core/version.js';

function bootstrapPadles() {
  window.PADLES_VERSION = APP_VERSION;
  const versionEl = document.getElementById('appVersionLabel');
  if (versionEl) versionEl.textContent = `v${APP_VERSION}`;
  const versionMeta = document.querySelector('meta[name="app-version"]');
  if (versionMeta) versionMeta.setAttribute('content', APP_VERSION);

  window.app = new PadlesShelfApp();
  window.padlesShelfApp = window.app;
  window.padlesApp = window.app;
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrapPadles);
} else {
  bootstrapPadles();
}
