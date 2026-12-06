// Translation lookup that fails loudly instead of printing "undefined".
export function t(dict, key, lang) {
  const value = key.split('.').reduce((node, part) => (node == null ? undefined : node[part]), dict);
  if (value === undefined || value === null || value === '') {
    throw new Error(`Missing translation: ${lang}.${key}`);
  }
  return value;
}

// Every key present in one language must exist in the other.
export function assertSameKeys(a, b, la, lb, prefix = '') {
  for (const k of Object.keys(a)) {
    const path = prefix ? `${prefix}.${k}` : k;
    if (!(k in b)) throw new Error(`Missing translation: ${lb}.${path}`);
    if (a[k] && typeof a[k] === 'object' && !Array.isArray(a[k])) assertSameKeys(a[k], b[k], la, lb, path);
  }
}

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
