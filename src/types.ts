export type ViewportMode = 'desktop' | 'tablet' | 'mobile';

// Pantalla activa: una página de la web (por su archivo .html) o una de las
// vistas auxiliares del editor.
export type ActiveScreen =
  | { kind: 'page'; archivo: string }
  | { kind: 'biblioteca' }
  | { kind: 'productos' }
  | { kind: 'carrusel' }
  | { kind: 'precios' }
  | { kind: 'banners' }
  | { kind: 'ajustes' };

export interface SitePage {
  archivo: string;
  nombre: string;
  color: string;
  grupo?: string;
}

export type FieldKind = 'text' | 'image' | 'color-bg' | 'color-text' | 'link' | 'section';

// Un campo editable encontrado en el DOM de la página real. Los ids son los
// mismos atributos que lee js/bl-images.js en la web:
//   text        → data-edit            (content.texts)
//   image       → img[data-slot]       (sitio_imagenes)
//   color-bg    → data-color-bg        (content.colors)
//   color-text  → data-color-text      (content.colors)
//   link        → a[data-link-id]      (content.links)
//   section     → [data-section]       (content.links['seccion:<id>'].hidden)
export interface EditableField {
  key: string; // kind + ':' + id, único dentro de la página
  kind: FieldKind;
  id: string;
  label: string;
  elIndex: number; // índice del elemento en la lista `elements` del lienzo
}

export interface SaveLogEntry {
  id: string;
  title: string;
  at: Date;
  ok: boolean;
  error?: string;
}

export type SaveState =
  | { kind: 'idle' }
  | { kind: 'saving' }
  | { kind: 'ok'; at: Date }
  | { kind: 'error'; msg: string };
