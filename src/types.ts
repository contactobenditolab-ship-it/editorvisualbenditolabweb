export type ViewportMode = '1440px' | '768px' | '375px';

export type ActiveScreen = 
  | 'contacto'
  | 'inicio'
  | 'bendito-lab'
  | 'dilo-bonito'
  | 'colaboradores'
  | 'newsletter-empresas'
  | 'newsletter-eventos'
  | 'newsletter-club-bendito'
  | 'newsletter-campana-verano'
  | 'biblioteca'
  | 'productos'
  | 'configuracion';

export interface PageSection {
  id: string;
  name: string;
  visible: boolean;
  locked?: boolean;
}

export interface BoxModelValues {
  marginTop: string;
  marginRight: string;
  marginBottom: string;
  marginLeft: string;
  paddingTop: string;
  paddingRight: string;
  paddingBottom: string;
  paddingLeft: string;
  width: string;
  height: string;
  textAlign: 'left' | 'center' | 'right' | 'justify';
}

export interface HistoryEntry {
  id: string;
  title: string;
  timestamp: string;
  author?: string;
  isCurrent?: boolean;
  changes?: Record<string, any>;
}

export interface PreflightItem {
  id: string;
  title: string;
  description?: string;
  status: 'pass' | 'warning' | 'error';
  fixLabel?: string;
}

export interface MediaAsset {
  id: string;
  title: string;
  category: 'Merch' | 'Packaging' | 'Eventos' | 'Branding';
  dimensions: string;
  size: string;
  url: string;
  alt: string;
  updatedAt: string;
}

export interface ProductItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  price: string;
  minOrder: string;
  tag: string;
  image: string;
  badgeColor: string;
}

export interface EditableHeroContent {
  eyebrow: string;
  titlePart1: string;
  highlightText: string;
  titlePart2: string;
  subtitle: string;
  ctaPrimaryText: string;
  ctaSecondaryText: string;
  showGuides: boolean;
  boxModel: BoxModelValues;
  fontSizePc: number;
  fontSizeTablet: number;
  fontSizeMobile: number;
  styleName: string;
  inUseCount: number;
}
