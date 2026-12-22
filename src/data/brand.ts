export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  accentGold: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandContact {
  address: string;
  phone: string;
  phoneDisplay: string;
  telegramHandle: string;
  telegramUrl: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  sloganFa: string;
  description: string;
  previewNotice: string;
  logoUrl: string;
  contact: BrandContact;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'popostudio',
  persianName: 'پوپو استودیو',
  latinName: 'PoPo Studio',
  domainTitle: 'فروش و پخش عمده پوشاک مدرن و ترند',
  slogan: 'STYLE • QUALITY • TREND',
  sloganFa: 'استایل، کیفیت و ترند در پخش عمده پوشاک',
  description:
    'پوپو استودیو مرجع فروش و پخش عمده پوشاک مدرن، اسپرت، کژوال و روزمره با تمرکز بر کیفیت پارچه و دوخت، برای تأمین سریع بوتیک‌ها، فروشگاه‌های پوشاک و آنلاین‌شاپ‌ها.',
  previewNotice:
    'پیش‌نمایش طراحی؛ مدل‌ها، قیمت‌های همکاری، حداقل تیراژ و موجودی‌ها نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/773612814_18089252768188655_5459993590349305040_n_0cbad8d3.jpg`,
  contact: {
    address: 'تهران، خیابان جمهوری، مرکز خرید پارسه',
    phone: '09379084369',
    phoneDisplay: '۰۹۳۷-۹۰۸-۴۳۶۹',
    telegramHandle: 'popostudio110',
    telegramUrl: 'https://t.me/popostudio110',
  },
  palette: {
    primary: '#e11d74',
    primaryHover: '#be185d',
    primarySoft: 'rgba(225, 29, 116, 0.1)',
    secondary: '#0284c7',
    accentGold: '#facc15',
    background: '#f8f9fb',
    surface: '#ffffff',
    surfaceAlt: '#f1f3f7',
    text: '#0f1115',
    muted: '#5c6370',
    border: '#e3e7ee',
    dark: '#0d0e12',
    darkElevated: '#171921',
  },
  searchKeywords: [
    'هودی اورسایز',
    'شلوار کارگو',
    'کاپشن بامبر',
    'ست اسپرت',
    'تیشرت باکسی',
    'دورس پنبه‌ای',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-accent-gold', palette.accentGold);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
