(() => {
  const TIMEOUT_MS = 60_000;
  const FADE_MS = 400;
  const MAX_ERROR_LENGTH = 360;
  const DEFAULT_ERROR = 'An unexpected startup error occurred.';

  const byId = (id) => document.getElementById(id);
  const screen = byId('startupScreen');
  const title = byId('startupTitle');
  const message = byId('startupMessage');
  const errorBox = byId('startupError');
  const errorMessage = byId('startupErrorMessage');
  const retry = byId('startupRetry');

  const listeners = new AbortController();
  const { signal } = listeners;
  let finished = false;
  let failed = false;
  let timeout;

  const setText = (element, text) => {
    if (element) element.textContent = text;
  };

  const fileName = (url) => new URL(url, document.baseURI).pathname.split('/').pop() || url;

  const showError = (reason) => {
    if (finished || failed || !screen) return;
    failed = true;
    clearTimeout(timeout);

    const text = String(reason?.message || reason || DEFAULT_ERROR);

    screen.classList.add('hasError');
    screen.setAttribute('role', 'alert');
    setText(title, 'STARTUP FAILED');
    setText(message, 'The title screen could not be opened.');
    setText(errorMessage, text.slice(0, MAX_ERROR_LENGTH));
    if (errorBox) errorBox.hidden = false;
  };

  const handleError = ({ target, error, message: errorText }) => {
    if (!target || target === window) {
      showError(error || errorText);
      return;
    }
    if (target.tagName === 'SCRIPT' && target.src) showError(`Could not load ${fileName(target.src)}`);
  };

  window.__appReady = () => {
    if (finished || !screen) return;
    finished = true;
    clearTimeout(timeout);
    listeners.abort();
    screen.classList.add('isReady');
    setTimeout(() => screen.remove(), FADE_MS);
  };

  window.__loadingStage = (stage) => {
    if (!finished && !failed) setText(message, stage);
  };

  window.addEventListener('error', handleError, { capture: true, signal });
  window.addEventListener('unhandledrejection', ({ reason }) => showError(reason || 'Startup could not finish.'), { signal });
  retry?.addEventListener('click', () => window.location.reload(), { signal });

  timeout = setTimeout(() => showError('Startup took too long. Check your connection and try again.'), TIMEOUT_MS);
})();