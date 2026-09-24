// Utilidades sobre el DOM de la página real cargada en el iframe del lienzo.
// Replican lo que hace js/bl-images.js en modo edición, pero dejando la UI
// (capas, inspector) fuera de la página, en el propio editor.
import { EditableField, FieldKind } from '../types';
import { ImageView, SiteFont } from './api';

export interface PageScan {
  elements: HTMLElement[];
  fields: EditableField[];
  rootVars: { name: string; original: string }[];
}

function short(s: string | null | undefined, n = 48): string {
  const t = (s || '').replace(/\s+/g, ' ').trim();
  return t.length > n ? t.slice(0, n - 1) + '…' : t;
}

export function scanPage(doc: Document): PageScan {
  const elements: HTMLElement[] = [];
  const fields: EditableField[] = [];
  const seen = new Set<string>();

  const indexOf = (el: HTMLElement) => {
    let i = elements.indexOf(el);
    if (i === -1) {
      elements.push(el);
      i = elements.length - 1;
    }
    return i;
  };
  const add = (kind: FieldKind, id: string | null, el: HTMLElement, label: string) => {
    if (!id) return;
    const key = kind + ':' + id;
    // El mismo id puede aparecer varias veces en una página (p.ej. el mismo
    // color de fondo en dos secciones); se guarda una sola vez y se aplica a
    // todas, así que en capas basta con la primera.
    if (seen.has(key)) return;
    seen.add(key);
    fields.push({ key, kind, id, label: label || id, elIndex: indexOf(el) });
  };

  doc.querySelectorAll<HTMLElement>('[data-edit]').forEach((el) =>
    add('text', el.getAttribute('data-edit'), el, short(el.textContent)),
  );
  // bl-images.js marca con data-slot cualquier <img src> al cargar (si no lo
  // traía ya del HTML), así que todas las fotos son editables, como en el admin.
  doc.querySelectorAll<HTMLImageElement>('img[src]').forEach((img) => {
    const slot = img.getAttribute('data-slot') || normalizeSrc(img.getAttribute('src'));
    img.setAttribute('data-slot', slot);
    add('image', slot, img, short(img.alt) || slot);
  });
  doc.querySelectorAll<HTMLElement>('[data-color-bg]').forEach((el) =>
    add('color-bg', el.getAttribute('data-color-bg'), el, el.getAttribute('data-color-bg') || ''),
  );
  doc.querySelectorAll<HTMLElement>('[data-color-text]').forEach((el) =>
    add('color-text', el.getAttribute('data-color-text'), el, el.getAttribute('data-color-text') || ''),
  );
  doc.querySelectorAll<HTMLAnchorElement>('a[data-link-id]').forEach((a) =>
    add('link', a.getAttribute('data-link-id'), a, a.getAttribute('aria-label') || short(a.textContent) || ''),
  );
  doc.querySelectorAll<HTMLElement>('[data-section]').forEach((el) => {
    const heading = el.querySelector('h1, h2, h3');
    add('section', el.getAttribute('data-section'), el, short(heading?.textContent) || el.getAttribute('data-section') || '');
  });

  return { elements, fields, rootVars: discoverRootVars(doc) };
}

export function normalizeSrc(src: string | null): string {
  return (src || '').replace(/^\.?\//, '').split('?')[0];
}

// Variables CSS de color declaradas en :root (--deep, --poppy…). Guardarlas
// con su nombre como id hace que bl-images.js las reaplique en todo el sitio.
export function discoverRootVars(doc: Document): { name: string; original: string }[] {
  const names: { name: string; original: string }[] = [];
  for (const sheet of Array.from(doc.styleSheets)) {
    let rules: CSSRuleList | null = null;
    try {
      rules = sheet.cssRules;
    } catch {
      continue;
    }
    if (!rules) continue;
    for (const rule of Array.from(rules)) {
      const r = rule as CSSStyleRule;
      if (r.selectorText !== ':root' || !r.style) continue;
      for (let k = 0; k < r.style.length; k++) {
        const prop = r.style[k];
        if (!prop.startsWith('--')) continue;
        const name = prop.slice(2);
        const val = r.style.getPropertyValue(prop).trim();
        // Solo las que son un color; --radius, --font… no se pueden editar
        // con un selector de color.
        // `original` es el valor escrito en el CSS de la página, antes de
        // que bl-images.js aplique el color guardado encima.
        if (/^#|^rgb|^hsl/i.test(val) && !names.some((n) => n.name === name)) names.push({ name, original: toHex(val) });
      }
    }
  }
  return names;
}

export function hasClippingAncestor(el: Element): boolean {
  const win = el.ownerDocument.defaultView;
  if (!win) return false;
  let node = el.parentElement;
  while (node && node !== el.ownerDocument.body) {
    const cs = win.getComputedStyle(node);
    if (cs.overflow === 'hidden' || cs.overflowX === 'hidden' || cs.overflowY === 'hidden' || cs.overflow === 'clip') {
      return true;
    }
    node = node.parentElement;
  }
  return false;
}

export function applyView(img: HTMLElement, view: ImageView | null) {
  if (!view) {
    img.style.transform = '';
    return;
  }
  img.style.transformOrigin = 'center center';
  img.style.transform = `scale(${view.s}) translate(${view.x}%, ${view.y}%)`;
}

export function toHex(color: string): string {
  const c = (color || '').trim();
  if (/^#[0-9a-f]{6}$/i.test(c)) return c;
  if (/^#[0-9a-f]{3}$/i.test(c)) return '#' + c.slice(1).split('').map((x) => x + x).join('');
  const m = c.match(/rgba?\((\d+)[,\s]+(\d+)[,\s]+(\d+)/i);
  if (!m) return '#000000';
  return '#' + [m[1], m[2], m[3]].map((n) => Number(n).toString(16).padStart(2, '0')).join('');
}

export function currentColor(el: HTMLElement, kind: 'color-bg' | 'color-text'): string {
  const cs = el.ownerDocument.defaultView!.getComputedStyle(el);
  return toHex(kind === 'color-bg' ? cs.backgroundColor : cs.color);
}

export function rootVarValue(doc: Document, name: string): string {
  return toHex(doc.defaultView!.getComputedStyle(doc.documentElement).getPropertyValue('--' + name));
}

// Aplica un color igual que applyColors() de bl-images.js: a todos los
// elementos con ese id, no solo al seleccionado.
export function applyColorToDoc(doc: Document, id: string, value: string) {
  doc.documentElement.style.setProperty('--' + id, value);
  doc.querySelectorAll<HTMLElement>('[data-color-bg]').forEach((el) => {
    if (el.getAttribute('data-color-bg') === id) el.style.backgroundColor = value;
  });
  doc.querySelectorAll<HTMLElement>('[data-color-text]').forEach((el) => {
    if (el.getAttribute('data-color-text') === id) el.style.color = value;
  });
}

export function applyTextToDoc(doc: Document, id: string, html: string, except?: Element) {
  doc.querySelectorAll<HTMLElement>('[data-edit]').forEach((el) => {
    if (el !== except && el.getAttribute('data-edit') === id) el.innerHTML = html;
  });
}

const EDITOR_CSS = `
[data-ve-hover]{outline:2px dashed rgba(54,148,239,.8)!important;outline-offset:2px;cursor:pointer!important;}
[data-ve-selected]{outline:2px solid #ea6949!important;outline-offset:2px;}
[data-ve-hidden]{opacity:.35!important;outline:2px dashed #F87171!important;outline-offset:-2px;}
[data-ve-selected][contenteditable="true"]{outline-color:#3694ef!important;background:rgba(54,148,239,.08);cursor:text!important;}
`;

// Las secciones ocultas en la web (bl-images.js les pone display:none) se
// siguen enseñando en el lienzo, atenuadas, para poder volver a mostrarlas.
export const sectionKey = (id: string) => 'seccion:' + id;

export function markHiddenSection(el: HTMLElement, hidden: boolean) {
  if (hidden) {
    el.style.display = '';
    el.setAttribute('data-ve-hidden', '');
  } else {
    el.style.display = '';
    el.removeAttribute('data-ve-hidden');
  }
}

// @font-face de las tipografías subidas, en el documento que se pase (la
// página del lienzo o el propio editor, para las vistas previas).
export function injectFonts(doc: Document, fonts: SiteFont[]) {
  let tag = doc.getElementById('ve-fonts');
  if (!tag) {
    tag = doc.createElement('style');
    tag.id = 've-fonts';
    doc.head.appendChild(tag);
  }
  tag.textContent = fonts
    .map((f) => `@font-face{font-family:'${f.name}';src:url('${f.url}')${f.format ? ` format('${f.format}')` : ''};font-display:swap;}`)
    .join('');
}

// Tipografías que ya carga la web en todas las páginas.
export const SITE_FONTS: { label: string; value: string }[] = [
  { label: 'Helvetica World (títulos)', value: "'Helvetica World','Helvetica Neue',Helvetica,Arial,sans-serif" },
  { label: 'Inter (texto)', value: "'Inter',sans-serif" },
];

export const fontStack = (name: string) => `'${name}',sans-serif`;

export function injectEditorStyles(doc: Document) {
  if (doc.getElementById('ve-editor-css')) return;
  const style = doc.createElement('style');
  style.id = 've-editor-css';
  style.textContent = EDITOR_CSS;
  doc.head.appendChild(style);
}
