// Cliente de las APIs de la web oficial (repo bendito-lab-canva).
//
// El editor no tiene backend propio: /api/*, las páginas *.html y sus
// assets se sirven desde www.benditolab.com a través de un proxy en el mismo
// origen (vercel.json en producción, server.proxy de vite.config.ts en
// local). Por eso todo va con rutas relativas y el iframe del lienzo puede
// leer y tocar el DOM de la página real.
//
// El token se guarda con la misma clave que usa js/bl-api.js en la web, así
// las páginas cargadas en el iframe también ven la sesión.

export const TOKEN_KEY = 'bl_session_token';

export interface SiteContent {
  images: Record<string, string>;
  imageView: Record<string, ImageView>;
  colors: Record<string, string>;
  texts: Record<string, string>;
  links: Record<string, { url?: string; hidden?: boolean }>;
  updatedAt?: string | null;
}

export interface ImageView {
  s: number;
  x: number;
  y: number;
}

export function getToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setToken(token: string | null) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    /* modo privado sin storage: la sesión dura lo que la pestaña */
  }
}

export class AuthError extends Error {}

async function post<T = any>(path: string, body: unknown): Promise<T> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  const token = getToken();
  if (token) headers.Authorization = 'Bearer ' + token;
  const r = await fetch(path, { method: 'POST', headers, body: JSON.stringify(body) });
  let d: any = null;
  try {
    d = await r.json();
  } catch {
    /* respuesta sin JSON (p.ej. 413 de Vercel) */
  }
  if (r.status === 401) {
    setToken(null);
    throw new AuthError('La sesión ha caducado, vuelve a entrar');
  }
  if (!r.ok || (d && d.error)) {
    throw new Error((d && d.error) || `Error ${r.status}`);
  }
  return d as T;
}

export async function login(password: string): Promise<boolean> {
  const r = await fetch('/api/auth', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  });
  const d = await r.json().catch(() => ({}));
  if (r.status === 429) throw new Error(d.error || 'Demasiados intentos, espera un rato');
  if (d.ok && d.token) {
    setToken(d.token);
    return true;
  }
  if (d.error) throw new Error(d.error);
  return false;
}

export async function fetchContent(): Promise<SiteContent> {
  const r = await fetch('/api/content', { cache: 'no-store' });
  if (!r.ok) throw new Error('No se pudo leer /api/content');
  const d = await r.json();
  return {
    images: d.images || {},
    imageView: d.imageView || {},
    colors: d.colors || {},
    texts: d.texts || {},
    links: d.links || {},
    updatedAt: d.updatedAt || null,
  };
}

export const saveText = (id: string, text: string) => post('/api/save-text', { id, text });

export const saveColor = (id: string, value: string) => post('/api/save-color', { id, value });

export const saveLink = (id: string, patch: { url?: string; hidden?: boolean }) =>
  post('/api/save-color', { id, ...patch });

export const saveImageView = (path: string, view: ImageView) =>
  post('/api/save-image-view', { path, ...view });

export const uploadImage = (path: string, dataUrl: string) =>
  post<{ ok: true; url: string; path: string }>('/api/upload-image', { path, dataUrl });

export const deleteImage = (path: string) => post('/api/delete-image', { path });

export interface Articulo {
  id: string;
  nombre: string;
  marca?: string;
  categoria?: string;
  subcategoria?: string;
  descripcion_corta?: string;
  imagen_principal_url?: string;
  moq?: number;
  precio_desde?: number;
  [k: string]: unknown;
}

export async function fetchCatalogo(): Promise<Articulo[]> {
  const r = await fetch('/api/catalogo');
  if (!r.ok) throw new Error('No se pudo leer el catálogo');
  const d = await r.json();
  return d.articulos || [];
}

// Misma compresión que js/bl-images.js: webp, lado mayor 1600px y calidad
// bajando hasta caber holgado en el límite de 4MB de /api/upload-image.
export async function resizeImageToDataUrl(file: File, maxDim = 1600, quality = 0.82): Promise<string> {
  const bitmap = await createImageBitmap(file);
  try {
    const scale = Math.min(1, maxDim / Math.max(bitmap.width, bitmap.height));
    const w = Math.max(1, Math.round(bitmap.width * scale));
    const h = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    canvas.getContext('2d')!.drawImage(bitmap, 0, 0, w, h);
    let q = quality;
    let dataUrl = canvas.toDataURL('image/webp', q);
    while (dataUrl.length > 3.6 * 1024 * 1024 && q > 0.35) {
      q -= 0.1;
      dataUrl = canvas.toDataURL('image/webp', q);
    }
    return dataUrl;
  } finally {
    bitmap.close?.();
  }
}

// ── GitHub (api/github-publish) ─────────────────────────────────────────
// Solo puede leer/escribir las páginas de la lista blanca del servidor
// (portada.html, dilo-bonito.html…). Cada escritura es un commit en main de
// bendito-lab-canva, así que Vercel redespliega la web (~30 s).
function b64ToUtf8(b64: string): string {
  const bin = atob(b64.replace(/\n/g, ''));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}
function utf8ToB64(s: string): string {
  const bytes = new TextEncoder().encode(s);
  let bin = '';
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin);
}

export async function ghGetFile(path: string): Promise<{ text: string; sha: string }> {
  const d = await post<{ content: string; sha: string }>('/api/github-publish', { op: 'get', path });
  return { text: b64ToUtf8(d.content), sha: d.sha };
}

export const ghPutFile = (path: string, text: string, message: string, sha: string) =>
  post('/api/github-publish', { op: 'put', path, content: utf8ToB64(text), message, sha });

// ── Supabase (api/db) ───────────────────────────────────────────────────
async function dbGet<T>(params: Record<string, string>): Promise<T> {
  const headers: Record<string, string> = {};
  const token = getToken();
  if (token) headers.Authorization = 'Bearer ' + token;
  const r = await fetch('/api/db?' + new URLSearchParams(params), { headers });
  const d = await r.json().catch(() => ({}));
  if (r.status === 401) {
    setToken(null);
    throw new AuthError('La sesión ha caducado, vuelve a entrar');
  }
  if (!r.ok || d.error) throw new Error(d.error || `Error ${r.status}`);
  return d.data as T;
}

export interface PrecioPortal {
  id: string;
  seccion: string;
  nombre: string;
  precio: string;
  tipo: 'fijo' | 'desde' | 'consultar';
  visible: boolean;
  orden: number;
}

export const fetchPreciosPortal = () => dbGet<PrecioPortal[]>({ tabla: 'precios_portal' });
export const savePrecioPortal = (p: PrecioPortal) => post('/api/db', { accion: 'guardarPrecio', datos: p });
export const deletePrecioPortal = (id: string) => post('/api/db', { accion: 'eliminarPrecio', id });

export const fetchCalcPrecios = () => dbGet<Record<string, string>>({ tabla: 'calc_precios' });
export const saveCalcPrecios = (datos: Record<string, string>) => post('/api/db', { accion: 'guardarCalcPrecios', datos });
