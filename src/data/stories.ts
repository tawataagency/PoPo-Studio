import type { CategoryId } from './categories';

import hoodieImg from '../assets/images/product_oversize_hoodie_1797929664660.jpg';
import cargoImg from '../assets/images/product_cargo_pants_1797929667080.jpg';
import bomberImg from '../assets/images/product_bomber_jacket_1797929665914.jpg';
import sportSetImg from '../assets/images/product_sport_set_1797929666588.jpg';
import teeImg from '../assets/images/product_graphic_tee_1797929668505.jpg';
import denimBaggySvg from '../assets/images/product_denim_baggy.svg';
import streetCapSvg from '../assets/images/product_street_cap.svg';
import pufferVestSvg from '../assets/images/product_puffer_vest.svg';

export type StoryIconKey =
  | 'shirt'
  | 'layers'
  | 'tag'
  | 'scissors'
  | 'sparkles'
  | 'package'
  | 'trending'
  | 'crown';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  coverImage: string;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-hoodie',
    title: 'هودی اورسایز',
    icon: 'layers',
    coverImage: hoodieImg,
    badge: 'پرفروش',
    slides: [
      {
        id: 'st-1-1',
        headline: 'هودی سه‌نخ پنبه سنگین کد H-101',
        caption: 'فرم اورسایز سرشانه افتاده با رنگ‌بندی ذغالی، طوسی سنگی و شیری در پک ۶ عددی.',
        accentLabel: 'کالکشن فصل',
        targetProductId: 'popo-hoodie-oversize',
        gradientClass: 'from-[#0d0e12] via-[#3a0c26] to-[#0d0e12]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ و سری سایز پیش از ثبت سفارش',
        caption: 'امکان بررسی حداقل تعداد سفارش و قیمت همکاری هر عدد در صفحه اختصاصی محصول.',
        accentLabel: 'سفارش عمده',
        targetProductId: 'popo-hoodie-oversize',
        gradientClass: 'from-[#0d0e12] via-[#171921] to-[#1e1b4b]',
      },
    ],
  },
  {
    id: 'story-cargo',
    title: 'شلوار کارگو',
    icon: 'scissors',
    coverImage: cargoImg,
    badge: 'ترند',
    slides: [
      {
        id: 'st-2-1',
        headline: 'شلوار کارگو کتان بگ شش‌جیب',
        caption: 'پارچه تیول ضخیم با استوپر پایین پا و سری‌بندی کامل ۳۰ تا ۳۶.',
        accentLabel: 'استایل خیابانی',
        targetProductId: 'popo-cargo-twill',
        gradientClass: 'from-[#0d0e12] via-[#1f2922] to-[#0d0e12]',
      },
    ],
  },
  {
    id: 'story-bomber',
    title: 'بامبر جکت',
    icon: 'crown',
    coverImage: bomberImg,
    slides: [
      {
        id: 'st-3-1',
        headline: 'کاپشن بامبر مات باکسی کد J-302',
        caption: 'ضدباد، مینیمال و ایده‌آل برای ویترین پاییزه بوتیک‌های مدرن.',
        accentLabel: 'کالکشن شهری',
        targetProductId: 'popo-bomber-urban',
        gradientClass: 'from-[#0d0e12] via-[#1f2430] to-[#0d0e12]',
      },
    ],
  },
  {
    id: 'story-set',
    title: 'ست اسپرت',
    icon: 'package',
    coverImage: sportSetImg,
    badge: 'پک',
    slides: [
      {
        id: 'st-4-1',
        headline: 'ست دو‌تکه دورس و شلوار راسته',
        caption: 'آماده فروش به‌صورت ست کامل برای آنلاین‌شاپ‌ها با حداقل سفارش ۴ ست.',
        accentLabel: 'پک هماهنگ',
        targetProductId: 'popo-sport-set',
        gradientClass: 'from-[#0d0e12] via-[#0c2d48] to-[#0d0e12]',
      },
    ],
  },
  {
    id: 'story-tee',
    title: 'تیشرت باکسی',
    icon: 'shirt',
    coverImage: teeImg,
    slides: [
      {
        id: 'st-5-1',
        headline: 'تیشرت سوپرپنبه ۲۸۰ گرم',
        caption: 'پک‌های ۱۲ عددی اقتصادی با یقه ضخیم ایستاده برای فروش چهارفصل.',
        accentLabel: 'بیسیک پرگردش',
        targetProductId: 'popo-boxy-tee',
        gradientClass: 'from-[#0d0e12] via-[#27272a] to-[#0d0e12]',
      },
    ],
  },
  {
    id: 'story-denim',
    title: 'جین واید',
    icon: 'trending',
    coverImage: denimBaggySvg,
    slides: [
      {
        id: 'st-6-1',
        headline: 'جین بگ سنگ‌شور آبی کلاسیک',
        caption: 'دوخت کنتراست و تن‌خور ریلکس مناسب ست شدن با هودی و بامبر.',
        accentLabel: 'ترند روز',
        targetProductId: 'popo-denim-baggy',
        gradientClass: 'from-[#0d0e12] via-[#1e3a5f] to-[#0d0e12]',
      },
    ],
  },
  {
    id: 'story-puffer',
    title: 'پافر مات',
    icon: 'sparkles',
    coverImage: pufferVestSvg,
    slides: [
      {
        id: 'st-7-1',
        headline: 'جلیقه پافر پفکی یقه ایستاده',
        caption: 'گزینه جذاب برای لایه‌پوشی زمستانی و استایل اسپرت شهری.',
        accentLabel: 'فصل سرد',
        targetProductId: 'popo-puffer-vest',
        gradientClass: 'from-[#0d0e12] via-[#26282e] to-[#0d0e12]',
      },
    ],
  },
  {
    id: 'story-cap',
    title: 'کلاه و اکسسوری',
    icon: 'tag',
    coverImage: streetCapSvg,
    slides: [
      {
        id: 'st-8-1',
        headline: 'کلاه کپ کتان شست‌خورده جین ۱۲ عددی',
        caption: 'اکسسوری کم‌ریسک و پرفروش برای تکمیل سبد خرید مشتریان فروشگاه.',
        accentLabel: 'اکسسوری',
        targetProductId: 'popo-cap-urban',
        gradientClass: 'from-[#0d0e12] via-[#3f1128] to-[#0d0e12]',
      },
    ],
  },
];
