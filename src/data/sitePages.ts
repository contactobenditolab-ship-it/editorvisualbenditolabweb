import { SitePage } from '../types';

// Páginas de la web (bendito-lab-canva) que salen en el editor. Si se añade
// una página nueva a la web, hay que añadirla aquí y cargar en ella
// js/bl-images.js para que lo editado se aplique.
export const SITE_PAGES: SitePage[] = [
  { archivo: 'portada.html', nombre: 'Portada', color: '#E2704A' },
  { archivo: 'bendito-lab.html', nombre: 'Bendito Lab', color: '#93ACA7' },
  { archivo: 'colaboradores.html', nombre: 'Colaboradores', color: '#2F8FEA' },
  { archivo: 'dilo-bonito.html', nombre: 'Dilo Bonito', color: '#B6A8DB' },
  { archivo: 'faq.html', nombre: 'FAQ', color: '#9AB791' },
  { archivo: 'catalogo.html', nombre: 'Catálogo', color: '#E3A29C' },
  { archivo: 'contacto.html', nombre: 'Contacto', color: '#E2704A' },
  { archivo: 'link-bio.html', nombre: 'Link Bio (móvil)', color: '#E2704A' },
  { archivo: 'area-clientes.html', nombre: 'Área Clientes', color: '#E2704A' },
  { archivo: 'newsletter-eventos.html', nombre: 'Newsletter · Eventos', color: '#E8C24A', grupo: 'Newsletter' },
  { archivo: 'newsletter-empresas.html', nombre: 'Newsletter · Empresas', color: '#E8C24A', grupo: 'Newsletter' },
  { archivo: 'newsletter-colaboradores.html', nombre: 'Newsletter · Colaboradores', color: '#E8C24A', grupo: 'Newsletter' },
  { archivo: 'newsletter-club.html', nombre: 'Newsletter · Bendito Club', color: '#E8C24A', grupo: 'Newsletter' },
  { archivo: 'articulo-stand-boda.html', nombre: 'Art. Stand en boda', color: '#E8C24A', grupo: 'Artículos' },
  { archivo: 'articulo-elige-articulos.html', nombre: 'Art. Elige artículos', color: '#E8C24A', grupo: 'Artículos' },
  { archivo: 'articulo-uniformes.html', nombre: 'Art. Uniformes', color: '#E8C24A', grupo: 'Artículos' },
  { archivo: 'articulo-monouso.html', nombre: 'Art. Monouso', color: '#E8C24A', grupo: 'Artículos' },
  { archivo: 'articulo-personalizacion-directo-empresa.html', nombre: 'Art. Personalización en empresa', color: '#E8C24A', grupo: 'Artículos' },
  { archivo: 'articulo-regalo-corporativo.html', nombre: 'Art. Regalo corporativo', color: '#E8C24A', grupo: 'Artículos' },
  { archivo: 'articulo-packs-estacionales.html', nombre: 'Art. Packs estacionales', color: '#E8C24A', grupo: 'Artículos' },
  { archivo: 'articulo-comision-evento.html', nombre: 'Art. Comisión por evento', color: '#E8C24A', grupo: 'Artículos' },
  { archivo: 'articulo-servicio-exclusivo.html', nombre: 'Art. Servicio exclusivo', color: '#E8C24A', grupo: 'Artículos' },
  { archivo: 'articulo-cero-gestion.html', nombre: 'Art. Cero gestión', color: '#E8C24A', grupo: 'Artículos' },
];

// Paleta de marca: la misma que BRAND_COLORS en js/bl-images.js.
export const BRAND_COLORS = [
  { name: 'Azul marino', hex: '#17233F' },
  { name: 'Azul medio', hex: '#2F8FEA' },
  { name: 'Azul cielo', hex: '#93ACA7' },
  { name: 'Amarillo', hex: '#E8C24A' },
  { name: 'Coral', hex: '#E2704A' },
  { name: 'Crema', hex: '#F4F1E6' },
  { name: 'Blanco cálido', hex: '#FBF4E9' },
  { name: 'Gris texto', hex: '#666666' },
  { name: 'Gris bordes', hex: '#E3DFCF' },
];

export const SITE_URL = 'https://www.benditolab.com';
