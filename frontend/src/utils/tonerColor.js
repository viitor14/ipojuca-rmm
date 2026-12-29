/**
 * Utilitário compartilhado para inferir a cor real de cartuchos/toners CMYK
 * mesmo quando o backend/banco armazenou códigos de modelo (ex.: TK-5232C/M/Y/K,
 * CLT-C404S) com cor legada "black".
 */

export function inferTonerColorFromName(name) {
  const s = String(name || '').toLowerCase();
  if (/cyan|ciano|\b(toner|tinta|ink|cartridge|cartucho)\s+c\b|\bclt[-\s]?c\d|\d{2,}c\b/.test(s)) {
    return 'cyan';
  }
  if (
    /magenta|\b(toner|tinta|ink|cartridge|cartucho)\s+m\b|\bcmy\b|tri[-\s]?col|\bclt[-\s]?m\d|\d{2,}m\b/.test(
      s
    )
  ) {
    return 'magenta';
  }
  if (/yellow|amarel|\b(toner|tinta|ink|cartridge|cartucho)\s+y\b|\bclt[-\s]?y\d|\d{2,}y\b/.test(s)) {
    return 'yellow';
  }
  if (/drum|cilindro|imagem|imaging|fuser|fusor|waste|residuo|maintenance|manuten[cç]|collector|absorber|transfer|belt/.test(s)) {
    return 'drum';
  }
  return 'black';
}

export function resolveTonerColorKey(rawColor, name) {
  const c = String(rawColor || '').trim().toLowerCase();
  const inferred = inferTonerColorFromName(name);
  if (c === '#00ffff' || c === 'cyan' || c === 'ciano' || c === 'c') return 'cyan';
  if (
    c === '#ff00ff' ||
    c === 'magenta' ||
    c === 'm' ||
    c === 'cmy' ||
    c === 'tri-color' ||
    c === 'tricolor' ||
    c === 'color'
  ) {
    return 'magenta';
  }
  if (c === '#ffff00' || c === 'yellow' || c === 'amarelo' || c === 'y') return 'yellow';
  if (c === '#000000' || c === 'black' || c === 'preto' || c === 'k') {
    return inferred !== 'black' ? inferred : 'black';
  }
  if (c === 'drum') return 'drum';
  if (/^#[0-9a-f]{6}$/i.test(c)) return c;
  return inferred;
}

export function isDeviceColorPrinter(device) {
  if (!device) return false;
  if (device.is_color_printer_mode === 'MONO') return false;
  if (device.is_color_printer) return true;
  const toners = Array.isArray(device.metrics?.toners) ? device.metrics.toners : [];
  return toners.some((t) =>
    ['cyan', 'magenta', 'yellow'].includes(resolveTonerColorKey(t?.color, t?.name))
  );
}
