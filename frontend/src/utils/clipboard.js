/**
 * Copia texto para a área de transferência com suporte universal a HTTP e HTTPS.
 * Em ambientes HTTP (ex.: VPS sem TLS como http://ip:porta), `navigator.clipboard`
 * fica indisponível por política de segurança do navegador; o fallback via textarea
 * + execCommand('copy') garante funcionamento confiável.
 */
export async function copyTextToClipboard(rawText) {
  const text = String(rawText ?? '');
  if (!text) return false;

  if (
    typeof navigator !== 'undefined' &&
    navigator.clipboard?.writeText &&
    typeof window !== 'undefined' &&
    window.isSecureContext
  ) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Continua para o fallback legado abaixo
    }
  }

  if (typeof document === 'undefined') return false;

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  textarea.style.left = '-9999px';
  textarea.style.width = '1px';
  textarea.style.height = '1px';
  textarea.style.opacity = '0';
  textarea.style.pointerEvents = 'none';

  const prevActive = document.activeElement;
  try {
    document.body.appendChild(textarea);
    textarea.focus({ preventScroll: true });
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    return Boolean(document.execCommand('copy'));
  } catch {
    return false;
  } finally {
    if (textarea.parentNode) textarea.parentNode.removeChild(textarea);
    if (prevActive && typeof prevActive.focus === 'function') {
      try {
        prevActive.focus({ preventScroll: true });
      } catch {
        // Ignora caso o elemento anterior não possa receber foco
      }
    }
  }
}
