// @ts-check
/**
 * Tiny HTML templating helpers. Templates are plain functions that return strings.
 * Author-controlled content is trusted; use `esc()` for anything interpolated into
 * an attribute or taken from data that may contain markup characters.
 */

/**
 * Tagged template: joins arrays, drops null/undefined/false, leaves everything else as-is.
 * @param {TemplateStringsArray} strings
 * @param {...unknown} values
 * @returns {string}
 */
export function html(strings, ...values) {
  let out = '';
  strings.forEach((chunk, i) => {
    out += chunk;
    if (i < values.length) out += render(values[i]);
  });
  return out;
}

/** @param {unknown} value @returns {string} */
function render(value) {
  if (value === null || value === undefined || value === false || value === true) return '';
  if (Array.isArray(value)) return value.map(render).join('');
  return String(value);
}

/** Escape text for use in HTML text or attribute values. @param {unknown} value */
export function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Build an attribute string from an object. Falsy values are omitted, `true` renders a bare attribute.
 * @param {Record<string, string | number | boolean | null | undefined>} map
 */
export function attrs(map) {
  return Object.entries(map)
    .filter(([, v]) => v !== null && v !== undefined && v !== false && v !== '')
    .map(([k, v]) => (v === true ? ` ${k}` : ` ${k}="${esc(v)}"`))
    .join('');
}

/** Join class names, skipping falsy entries. @param {...(string | false | null | undefined)} names */
export function cx(...names) {
  return names.filter(Boolean).join(' ');
}

/** Stable slug for ids and anchors. @param {string} text */
export function slug(text) {
  return text
    .toLowerCase()
    .replace(/&[a-z]+;/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
