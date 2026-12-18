import { fixTextEncoding } from '../styles/theme';

export function comparePtBr(a, b) {
  return fixTextEncoding(String(a ?? '')).localeCompare(
    fixTextEncoding(String(b ?? '')),
    'pt-BR',
    { sensitivity: 'base', numeric: true }
  );
}

export function sortByLabel(items, getLabel = (x) => x) {
  if (!Array.isArray(items)) return [];
  return [...items].sort((a, b) => comparePtBr(getLabel(a), getLabel(b)));
}
