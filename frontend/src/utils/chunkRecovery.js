import { lazy } from 'react';

const RELOAD_STORAGE_KEY = 'pulso_rmm_chunk_reload_at';
const RELOAD_COOLDOWN_MS = 15000;

/**
 * Identifica erros causados por chunks desatualizados (após novo deploy na VPS
 * enquanto uma aba antiga permanece aberta no navegador).
 */
export function isChunkLoadError(err) {
  if (!err) return false;
  const msg = String(err?.message || err || '');
  const name = String(err?.name || '');
  return (
    name === 'ChunkLoadError' ||
    /Failed to fetch dynamically imported module/i.test(msg) ||
    /Importing a module script failed/i.test(msg) ||
    /error loading dynamically imported module/i.test(msg) ||
    /Loading chunk [\w-]+ failed/i.test(msg) ||
    /Unable to preload CSS/i.test(msg)
  );
}

/**
 * Recarrega a página no máximo uma vez dentro da janela de cooldown (15 s)
 * para evitar loop infinito caso o servidor esteja offline.
 */
export function triggerChunkReloadOnce() {
  if (typeof window === 'undefined') return false;
  try {
    const now = Date.now();
    const last = Number(window.sessionStorage.getItem(RELOAD_STORAGE_KEY) || 0);
    if (last > 0 && now - last < RELOAD_COOLDOWN_MS) {
      return false;
    }
    window.sessionStorage.setItem(RELOAD_STORAGE_KEY, String(now));
    window.location.reload();
    return true;
  } catch {
    return false;
  }
}

/**
 * Envolve React.lazy para recarregar automaticamente a página se o bundle
 * solicitar um chunk antigo removido por um deploy recente.
 */
export function lazyWithRetry(importer) {
  return lazy(() =>
    importer().catch((err) => {
      if (isChunkLoadError(err) && triggerChunkReloadOnce()) {
        // Mantém a Promise pendente até o navegador concluir o reload
        return new Promise(() => {});
      }
      throw err;
    })
  );
}

/**
 * Intercepta o evento nativo do Vite quando falha o pré-carregamento de CSS/JS.
 */
export function installChunkPreloadRecovery() {
  if (typeof window === 'undefined') return;
  window.addEventListener('vite:preloadError', (event) => {
    event?.preventDefault?.();
    triggerChunkReloadOnce();
  });
}
