import type { CategoryId } from './categories';

import heroShowroomImg from '../assets/images/hero_streetwear_studio_1797929665725.jpg';
import hoodieImg from '../assets/images/product_oversize_hoodie_1797929664660.jpg';
import cargoImg from '../assets/images/product_cargo_pants_1797929667080.jpg';
import bomberImg from '../assets/images/product_bomber_jacket_1797929665914.jpg';
import sportSetImg from '../assets/images/product_sport_set_1797929666588.jpg';
import teeImg from '../assets/images/product_graphic_tee_1797929668505.jpg';
import denimBaggySvg from '../assets/images/product_denim_baggy.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface StyleLineHighlight {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-wholesale-showroom',
    eyebrow: 'پخش عمده پوشاک مدرن و ترند · PoPo Studio',
    title: 'استایل، کیفیت و ترند برای ویترین شما',
    subtitle: 'تأمین مستقیم هودی، کارگو، بامبر و ست‌های اسپرت با قیمت همکاری و سری‌بندی کامل ویژه بوتیک‌ها و آنلاین‌شاپ‌ها',
    ctaLabel: 'مشاهده کالکشن عمده',
    targetCategory: 'all',
    image: heroShowroomImg,
    gradientBg: 'from-[#0d0e12] via-[#171921] to-[#3a0c26]',
  },
  {
    id: 'slide-hoodies-pack',
    eyebrow: 'کالکشن پرفروش پاییز و زمستان',
    title: 'هودی‌های اورسایز نخ‌پنبه سنگین',
    subtitle: 'گرماژ بالا، دوخت تمیز و رنگ‌بندی ترند در پک‌های ۶ عددی آماده ارسال برای فروشگاه‌های پوشاک',
    ctaLabel: 'بررسی هودی H-101',
    targetProductId: 'popo-hoodie-oversize',
    image: hoodieImg,
    gradientBg: 'from-[#0d0e12] via-[#1c1f29] to-[#0d0e12]',
  },
  {
    id: 'slide-sport-sets',
    eyebrow: 'پک‌های آماده فروش آنلاین‌شاپ‌ها',
    title: 'ست‌های اسپرت و کژوال دو‌تکه',
    subtitle: 'ترکیب هماهنگ دورس و شلوار راسته با قیمت همکاری شفاف و حداقل تیراژ اقتصادی',
    ctaLabel: 'مشاهده ست‌ها',
    targetCategory: 'sets',
    image: sportSetImg,
    gradientBg: 'from-[#0d0e12] via-[#0c2d48] to-[#171921]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-hoodies',
    tag: 'بیسیک و گرم',
    title: 'هودی و دورس اورسایز',
    subtitle: 'سه‌نخ پنبه سنگین‌وزن',
    categoryId: 'hoodies',
    image: hoodieImg,
    surfaceGradient: 'from-[#11131a] via-[#1c1f2b] to-[#4a112f]',
  },
  {
    id: 'quad-pants',
    tag: 'فرم ترند خیابانی',
    title: 'شلوار کارگو و جین بگ',
    subtitle: 'سری ۳۰ تا ۳۶ کامل',
    categoryId: 'pants',
    image: cargoImg,
    surfaceGradient: 'from-[#11131a] via-[#1f2620] to-[#18202c]',
  },
  {
    id: 'quad-jackets',
    tag: 'لایه‌پوشی مدرن',
    title: 'بامبر جکت و پافر',
    subtitle: 'مات، بادوام و مینیمال',
    categoryId: 'jackets',
    image: bomberImg,
    surfaceGradient: 'from-[#0f172a] via-[#1e293b] to-[#0d0e12]',
  },
  {
    id: 'quad-tshirts',
    tag: 'پرفروش چهارفصل',
    title: 'تیشرت باکسی و پولوشرت',
    subtitle: 'سوپرپنبه ۲۸۰ گرم',
    categoryId: 'tshirts',
    image: teeImg,
    surfaceGradient: 'from-[#171921] via-[#1e293b] to-[#0c4a6e]',
  },
];

export const STYLE_LINES_ROW_1: StyleLineHighlight[] = [
  { id: 'sl-street', name: 'Streetwear', subtitle: 'قواره‌های باکسی و اورسایز' },
  { id: 'sl-casual', name: 'Daily Casual', subtitle: 'پوشاک راحت و روزمره' },
  { id: 'sl-sport', name: 'Sport Essential', subtitle: 'ست‌های دورس و اسلش' },
  { id: 'sl-denim', name: 'Washed Denim', subtitle: 'جین‌های بگ و سنگ‌شور' },
  { id: 'sl-heavy', name: 'Heavy Cotton', subtitle: 'سوپرپنبه و سه‌نخ ضخیم' },
  { id: 'sl-layer', name: 'Urban Layers', subtitle: 'بامبر، پافر و دورس' },
];

export const STYLE_LINES_ROW_2: StyleLineHighlight[] = [
  { id: 'sl-moq', name: 'Wholesale Pack', subtitle: 'حداقل تیراژ اقتصادی' },
  { id: 'sl-size', name: 'Full Size Run', subtitle: 'سری‌بندی کامل M تا XXL' },
  { id: 'sl-palette', name: 'Trend Palette', subtitle: 'رنگ‌بندی ترند فصل' },
  { id: 'sl-boutique', name: 'Boutique Ready', subtitle: 'مناسب ویترین فروشگاه' },
  { id: 'sl-online', name: 'Online-Shop Fit', subtitle: 'عکاسی‌پسند و استاندارد' },
  { id: 'sl-parseh', name: 'Parseh Center', subtitle: 'پخش تهران · خیابان جمهوری' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-cargo-denim',
    title: 'شلوار کارگو و جین‌های واید',
    subtitle: 'دوخت بادوام و فرم آزاد در سری‌بندی کامل',
    categoryId: 'pants',
    image: denimBaggySvg,
  },
  {
    id: 'spot-sets-outer',
    title: 'ست‌های اسپرت و دورس‌های فصل',
    subtitle: 'ترکیب آماده برای افزایش میانگین سبد فروشگاه',
    categoryId: 'sets',
    image: sportSetImg,
  },
];
