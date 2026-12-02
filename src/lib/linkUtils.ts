// Enlaces de botones: web, email o WhatsApp.
//
// La web solo guarda una URL por enlace (content.links[id].url), así que el
// tipo no se guarda aparte: se deduce de la propia URL al volver a abrirla
// (mailto: → email, wa.me → WhatsApp, lo demás → web). No hace falta tocar
// el backend de bendito-lab-canva.

export type LinkType = 'web' | 'email' | 'whatsapp';

export interface LinkParts {
  type: LinkType;
  value: string; // web: URL · email: dirección · whatsapp: teléfono
  message: string; // email: asunto · whatsapp: mensaje inicial
}

const DEFAULT_COUNTRY = '34'; // España

export function whatsappDigits(raw: string): string {
  let d = raw.replace(/\D/g, '');
  if (d.startsWith('00')) d = d.slice(2);
  // Móvil o fijo español escrito sin prefijo (9 cifras): se añade el 34.
  if (d.length === 9 && /^[6789]/.test(d)) d = DEFAULT_COUNTRY + d;
  return d;
}

export function parseLink(href: string): LinkParts {
  const h = (href || '').trim();

  if (/^mailto:/i.test(h)) {
    const rest = h.slice(7);
    const [addr, query = ''] = rest.split('?');
    const subject = new URLSearchParams(query).get('subject') || '';
    return { type: 'email', value: decodeURIComponent(addr), message: subject };
  }

  const wa = h.match(/^https?:\/\/(?:wa\.me\/|api\.whatsapp\.com\/send\/?\?(?:[^#]*&)?phone=)(\d+)(?:[?&#](.*))?$/i);
  if (wa) {
    const text = new URLSearchParams(wa[2] || '').get('text') || '';
    return { type: 'whatsapp', value: wa[1], message: text };
  }

  return { type: 'web', value: h, message: '' };
}

export function buildLink({ type, value, message }: LinkParts): string {
  const v = value.trim();
  const msg = message.trim();
  if (!v) return '';

  if (type === 'email') {
    return `mailto:${v}${msg ? `?subject=${encodeURIComponent(msg)}` : ''}`;
  }
  if (type === 'whatsapp') {
    const phone = whatsappDigits(v);
    return `https://wa.me/${phone}${msg ? `?text=${encodeURIComponent(msg)}` : ''}`;
  }
  // Web: se respetan rutas internas (catalogo.html, /contacto, #seccion) y
  // URLs completas; un dominio suelto (benditolab.com/x) recibe https://.
  if (/^(https?:|mailto:|tel:|\/|#|\.)/i.test(v)) return v;
  if (/^[\w-]+(\.[\w-]+)+(\/|\?|#|$)/.test(v) && !/\.(html?|php)$/i.test(v)) return 'https://' + v;
  return v;
}

// Devuelve un texto de error si el valor no sirve para ese tipo, o null.
export function validateLink({ type, value }: LinkParts): string | null {
  const v = value.trim();
  if (!v) return 'Falta el enlace';
  if (type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Ese email no parece válido';
  if (type === 'whatsapp') {
    const n = whatsappDigits(v).length;
    if (n < 10 || n > 15) return 'El teléfono necesita el prefijo del país (ej. 34 600 123 456)';
  }
  return null;
}
