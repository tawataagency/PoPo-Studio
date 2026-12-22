import type { CategoryId } from './categories';

import hoodieImg from '../assets/images/product_oversize_hoodie_1797929664660.jpg';
import cargoImg from '../assets/images/product_cargo_pants_1797929667080.jpg';
import bomberImg from '../assets/images/product_bomber_jacket_1797929665914.jpg';
import sportSetImg from '../assets/images/product_sport_set_1797929666588.jpg';
import teeImg from '../assets/images/product_graphic_tee_1797929668505.jpg';
import crewneckSvg from '../assets/images/product_crewneck_sweatshirt.svg';
import denimBaggySvg from '../assets/images/product_denim_baggy.svg';
import pufferVestSvg from '../assets/images/product_puffer_vest.svg';
import poloKnitSvg from '../assets/images/product_polo_knit.svg';
import streetCapSvg from '../assets/images/product_street_cap.svg';
import toteBagSvg from '../assets/images/product_tote_bag.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number; // قیمت همکاری هر عدد (تومان)
  originalPrice?: number; // قیمت تکی / مرجع مقایسه (تومان)
  stock: number; // موجودی نمونه (عدد)
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  minOrderQty: number; // حداقل تعداد سفارش عمده (MOQ)
  orderStep: number; // ضریب افزایش تعداد (مثلاً ۲ یا ۳ یا ۶)
  packLabel: string; // توضیح بسته‌بندی / سری‌بندی
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'popo-hoodie-oversize',
    title: 'هودی اورسایز نخ‌پنبه سنگین‌وزن کد H-101',
    englishModel: 'PoPo Heavy Fleece Hoodie',
    brandName: 'PoPo Studio',
    categoryId: 'hoodies',
    categoryLabel: 'هودی و دورس',
    image: hoodieImg,
    gallery: [hoodieImg],
    hasVariants: true,
    minOrderQty: 6,
    orderStep: 2,
    packLabel: 'پک ۶ عددی (سری سایز M تا XXL)',
    isSpecialOffer: true,
    specialBadge: 'پرفروش عمده',
    bestSellerRank: 1,
    shortDescription:
      'هودی دورس سه‌نخ توکرکی با قواره اورسایز، کلاه دولایه ایستاده و کشباف مقاوم — مناسب بوتیک‌ها و آنلاین‌شاپ‌ها.',
    fullDescription:
      'این مدل نمونه برای نمایش جزئیات خرید عمده پوشاک در پوپو استودیو طراحی شده است. استفاده از پارچه دورس سه‌نخ با گرماژ بالا، دوخت تمیز سرشانه افتاده و حفظ فرم پس از شست‌وشو، این هودی را به گزینه‌ای محبوب برای کالکشن پاییز و زمستان تبدیل می‌کند. مشخصات، قیمت همکاری و موجودی این کالا نمونه هستند.',
    variants: [
      {
        id: 'h101-charcoal-pack',
        label: 'ذغالی مشکی · سری M تا XXL',
        colorName: 'ذغالی مشکی',
        colorHex: '#1f2937',
        optionGroupLabel: 'سایزبندی و سری',
        optionValue: 'سری M / L / XL / XXL',
        price: 790000,
        originalPrice: 980000,
        stock: 60,
        image: hoodieImg,
      },
      {
        id: 'h101-stone-pack',
        label: 'طوسی سنگی · سری M تا XXL',
        colorName: 'طوسی سنگی',
        colorHex: '#6b7280',
        optionGroupLabel: 'سایزبندی و سری',
        optionValue: 'سری M / L / XL / XXL',
        price: 790000,
        originalPrice: 980000,
        stock: 48,
        image: hoodieImg,
      },
      {
        id: 'h101-cream-ml',
        label: 'شیری استخوانی · سایز M و L',
        colorName: 'شیری استخوانی',
        colorHex: '#e5e0d5',
        optionGroupLabel: 'سایزبندی و سری',
        optionValue: 'سایزهای M و L',
        price: 810000,
        stock: 24,
        image: hoodieImg,
      },
      {
        id: 'h101-olive-xl',
        label: 'زیتونی مات · سایز XL و XXL',
        colorName: 'زیتونی مات',
        colorHex: '#4b5338',
        optionGroupLabel: 'سایزبندی و سری',
        optionValue: 'سایزهای XL و XXL',
        price: 810000,
        stock: 0,
        image: hoodieImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'دورس سه‌نخ پنبه توکرکی' },
      { label: 'گرماژ پارچه (نمونه)', value: '۳۸۰ گرم بر متر مربع' },
      { label: 'قواره (Fit)', value: 'اورسایز (Drop Shoulder)' },
      { label: 'حداقل تعداد سفارش', value: '۶ عدد (ضریب افزایش ۲ عددی)' },
      { label: 'نحوه بسته‌بندی', value: 'سلفون‌کشی تک و سری‌بندی کامل' },
      { label: 'فصل مناسب', value: 'پاییز و زمستان' },
    ],
    faqs: [
      {
        question: 'آیا امکان انتخاب رنگ‌بندی ترکیبی در سفارش عمده وجود دارد؟',
        answer: 'در حالت نمونه، هر سری با یک رنگ اصلی ثبت می‌شود؛ برای هماهنگی سفارش ترکیبی پیش از ارسال، از طریق شماره تماس یا تلگرام فروشگاه استعلام گرفته می‌شود.',
      },
      {
        question: 'چرا حداقل تعداد سفارش ۶ عدد تعیین شده است؟',
        answer: 'این عدد نمایشی برای شبیه‌سازی منطق قیمت همکاری در سفارش‌های عمده بوتیک‌ها و آنلاین‌شاپ‌ها قرار داده شده است.',
      },
    ],
  },
  {
    id: 'popo-cargo-twill',
    title: 'شلوار کارگو کتان بگ شش‌جیب کد P-204',
    englishModel: 'PoPo Wide Cargo Twill',
    brandName: 'PoPo Studio',
    categoryId: 'pants',
    categoryLabel: 'شلوار و کارگو',
    image: cargoImg,
    gallery: [cargoImg],
    hasVariants: true,
    minOrderQty: 4,
    orderStep: 2,
    packLabel: 'سری ۴ عددی (سایز ۳۰ تا ۳۶)',
    isSpecialOffer: true,
    specialBadge: 'ترند فصل',
    bestSellerRank: 2,
    shortDescription:
      'شلوار کارگو دمپا گشاد با پارچه کتان تیول ضخیم، جیب‌های پاکتی خوش‌فرم و بند تنظیم پایین پا.',
    fullDescription:
      'شلوار کارگو یکی از ستون‌های اصلی استایل خیابانی و کژوال در فروشگاه‌های پوشاک است. مدل P-204 با تن‌خور راحت، دوخت دوبل درزها و دمپای قابل تنظیم، هم برای استایل اسپرت و هم روزمره کاربرد دارد. اطلاعات و قیمت‌های این صفحه نمایشی هستند.',
    variants: [
      {
        id: 'p204-olive-series',
        label: 'سبز زیتونی · سری ۳۰ تا ۳۶',
        colorName: 'سبز زیتونی',
        colorHex: '#5c6344',
        optionGroupLabel: 'سری سایز',
        optionValue: 'سری ۳۰ / ۳۲ / ۳۴ / ۳۶',
        price: 685000,
        originalPrice: 850000,
        stock: 44,
        image: cargoImg,
      },
      {
        id: 'p204-black-series',
        label: 'مشکی کتان · سری ۳۰ تا ۳۶',
        colorName: 'مشکی کتان',
        colorHex: '#18181b',
        optionGroupLabel: 'سری سایز',
        optionValue: 'سری ۳۰ / ۳۲ / ۳۴ / ۳۶',
        price: 685000,
        originalPrice: 850000,
        stock: 36,
        image: cargoImg,
      },
      {
        id: 'p204-khaki-series',
        label: 'خاکی روشن · سری ۳۰ تا ۳۶',
        colorName: 'خاکی روشن',
        colorHex: '#9f947c',
        optionGroupLabel: 'سری سایز',
        optionValue: 'سری ۳۰ / ۳۲ / ۳۴ / ۳۶',
        price: 705000,
        stock: 20,
        image: cargoImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کتان تیول ضخیم شست‌خورده' },
      { label: 'فرم و تن‌خور', value: 'واید بگ (Wide Relaxed)' },
      { label: 'جزئیات طراحی', value: '۶ جیب کاربردی + استوپر پایین پا' },
      { label: 'حداقل تعداد سفارش', value: '۴ عدد (ضریب افزایش ۲ عددی)' },
      { label: 'سایزبندی سری', value: '۳۰ · ۳۲ · ۳۴ · ۳۶' },
    ],
    faqs: [
      {
        question: 'آیا پارچه پس از شست‌وشو آبرفت دارد؟',
        answer: 'در توضیحات نمونه این مدل شست‌وشوی اولیه در نظر گرفته شده است؛ مشخصات نهایی هر پارت تولیدی در زمان سفارش تأیید می‌شود.',
      },
    ],
  },
  {
    id: 'popo-bomber-urban',
    title: 'کاپشن بامبر شهری مات کد J-302',
    englishModel: 'PoPo Boxy Bomber Jacket',
    brandName: 'PoPo Studio',
    categoryId: 'jackets',
    categoryLabel: 'کت و کاپشن',
    image: bomberImg,
    gallery: [bomberImg],
    hasVariants: true,
    minOrderQty: 4,
    orderStep: 1,
    packLabel: 'حداقل ۴ عدد (سایز M تا XL)',
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'بامبر جکت مدرن با فرم باکسی، پارچه شمعی مات ضدپاشش، زیپ فلزی روان و آستر داخلی.',
    fullDescription:
      'بامبر جکت‌های مینیمال با قد استاندارد و فرم آزاد، از پرفروش‌ترین آیتم‌های پاییزه برای بوتیک‌های جوان‌پسند هستند. ترکیب دوخت تمیز سرآستین کشباف و پارچه مات، جلوه‌ای مرتب و مدرن به ویترین فروشگاه می‌دهد. اطلاعات فنی و موجودی نمونه هستند.',
    variants: [
      {
        id: 'j302-graphite',
        label: 'گرافیتی مات · سری M تا XL',
        colorName: 'گرافیتی مات',
        colorHex: '#4b5563',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'M / L / XL',
        price: 1180000,
        originalPrice: 1450000,
        stock: 32,
        image: bomberImg,
      },
      {
        id: 'j302-obsidian',
        label: 'مشکی مات · سری M تا XL',
        colorName: 'مشکی مات',
        colorHex: '#111827',
        optionGroupLabel: 'سایزبندی',
        optionValue: 'M / L / XL',
        price: 1180000,
        stock: 22,
        image: bomberImg,
      },
    ],
    specs: [
      { label: 'رویه (نمونه)', value: 'نایلون مات فشرده ضدباد' },
      { label: 'آستر داخلی', value: 'آستر ساتن سبک با دوخت لوزی' },
      { label: 'نوع یقه و مچ', value: 'کشباف دوپشته ضخیم' },
      { label: 'حداقل تعداد سفارش', value: '۴ عدد' },
      { label: 'مناسب برای', value: 'استایل شهری و روزمره' },
    ],
    faqs: [
      {
        question: 'مناسب چه بازه دمایی است؟',
        answer: 'برای هوای خنک پاییز و لایه‌پوشی روی هودی یا دورس در روزهای سردتر مناسب است.',
      },
    ],
  },
  {
    id: 'popo-sport-set',
    title: 'ست دورس و شلوار اسپرت دو‌تکه کد S-401',
    englishModel: 'PoPo Essential Track Set',
    brandName: 'PoPo Studio',
    categoryId: 'sets',
    categoryLabel: 'ست اسپرت و کژوال',
    image: sportSetImg,
    gallery: [sportSetImg, crewneckSvg],
    hasVariants: true,
    minOrderQty: 4,
    orderStep: 2,
    packLabel: 'پک ۴ ست (M تا XXL)',
    isSpecialOffer: true,
    specialBadge: 'پک ویژه',
    bestSellerRank: 4,
    shortDescription:
      'ست هماهنگ بلوز دورس یقه گرد و شلوار دمپا آزاد با پارچه ملانژ گرم‌بالا مناسب فروش ست کامل.',
    fullDescription:
      'فروش ست‌های اسپرت هماهنگ برای آنلاین‌شاپ‌ها و فروشگاه‌های پوشاک، نرخ تبدیل بالاتری دارد. ست S-401 با رنگ‌بندی خنثی، کمربند کشی بنددار و تن‌خور ریلکس برای استفاده روزمره، سفر و باشگاه طراحی شده است. مشخصات و قیمت نمونه هستند.',
    variants: [
      {
        id: 's401-melange-gray',
        label: 'طوسی ملانژ · سری M تا XXL',
        colorName: 'طوسی ملانژ',
        colorHex: '#9ca3af',
        optionGroupLabel: 'سری سایز ست',
        optionValue: 'M / L / XL / XXL',
        price: 1090000,
        originalPrice: 1320000,
        stock: 40,
        image: sportSetImg,
      },
      {
        id: 's401-charcoal',
        label: 'ذغالی سیر · سری M تا XXL',
        colorName: 'ذغالی سیر',
        colorHex: '#334155',
        optionGroupLabel: 'سری سایز ست',
        optionValue: 'M / L / XL / XXL',
        price: 1090000,
        originalPrice: 1320000,
        stock: 28,
        image: sportSetImg,
      },
    ],
    specs: [
      { label: 'محتویات هر ست', value: 'بلوز دورس یقه گرد + شلوار راسته' },
      { label: 'جنس پارچه (نمونه)', value: 'دورس دو‌نخ پنبه‌ای ملانژ' },
      { label: 'حداقل تعداد سفارش', value: '۴ ست (ضریب ۲ ست)' },
      { label: 'فرم شلوار', value: 'راسته ریلکس (Straight Fit)' },
    ],
    faqs: [
      {
        question: 'آیا بلوز و شلوار به‌صورت جداگانه هم قابل سفارش‌اند؟',
        answer: 'این محصول به‌صورت ست دوتکه همرنگ تعریف شده است تا یکدستی رنگ در ویترین فروشگاه حفظ شود.',
      },
    ],
  },
  {
    id: 'popo-boxy-tee',
    title: 'تیشرت باکسی سوپرپنبه ۲۸۰ گرم کد T-501',
    englishModel: 'PoPo Boxy Heavy Tee',
    brandName: 'PoPo Studio',
    categoryId: 'tshirts',
    categoryLabel: 'تیشرت و پولوشرت',
    image: teeImg,
    gallery: [teeImg],
    hasVariants: true,
    minOrderQty: 12,
    orderStep: 3,
    packLabel: 'پک ۱۲ عددی عمده (۴ رنگ)',
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'تیشرت یقه گرد ضخیم با قواره باکسی مدرن، یقه کشباف پهن و ایستایی عالی بدون بدن‌نما شدن.',
    fullDescription:
      'تیشرت پایه باکیفیت یکی از سریع‌فروش‌ترین کالاها در طول چهار فصل است. مدل T-501 با پارچه سوپرپنبه سنگین‌وزن، افتادگی دقیق سرشانه و یقه ضخیم ضدلختی، برای فروش ساده و همچنین استایل‌های لایه‌ای مناسب است. قیمت و موجودی نمونه هستند.',
    variants: [
      {
        id: 't501-offwhite',
        label: 'سفید استخوانی · پک ۱۲ عددی',
        colorName: 'سفید استخوانی',
        colorHex: '#edeae1',
        optionGroupLabel: 'سایزبندی سری',
        optionValue: 'M / L / XL / XXL',
        price: 340000,
        originalPrice: 440000,
        stock: 120,
        image: teeImg,
      },
      {
        id: 't501-black',
        label: 'مشکی واشی · پک ۱۲ عددی',
        colorName: 'مشکی واشی',
        colorHex: '#1c1917',
        optionGroupLabel: 'سایزبندی سری',
        optionValue: 'M / L / XL / XXL',
        price: 340000,
        originalPrice: 440000,
        stock: 96,
        image: teeImg,
      },
      {
        id: 't501-rose',
        label: 'رز سرخابی ملایم · پک ۱۲ عددی',
        colorName: 'رز ملایم',
        colorHex: '#c04474',
        optionGroupLabel: 'سایزبندی سری',
        optionValue: 'M / L / XL / XXL',
        price: 355000,
        stock: 48,
        image: teeImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'سوپرپنبه یک‌رو ضخیم (۲۸۰ گرم)' },
      { label: 'قواره (Fit)', value: 'باکسی اورسایز (Boxy Fit)' },
      { label: 'یقه', value: 'کشباف ۲.۵ سانتی‌متری ایستاده' },
      { label: 'حداقل تعداد سفارش', value: '۱۲ عدد (ضریب افزایش ۳ عددی)' },
    ],
    faqs: [
      {
        question: 'قیمت درج‌شده روی کارت مربوط به هر عدد است یا کل پک؟',
        answer: 'در تمام کالاهای پوپو استودیو، قیمت همکاری به‌ازای هر عدد نمایش داده می‌شود و جمع کل بر اساس تعداد انتخابی در سبد محاسبه می‌گردد.',
      },
    ],
  },
  {
    id: 'popo-crewneck-basic',
    title: 'دورس یقه گرد مینیمال سرمه‌ای کد H-108',
    englishModel: 'PoPo Minimal Crewneck',
    brandName: 'PoPo Studio',
    categoryId: 'hoodies',
    categoryLabel: 'هودی و دورس',
    image: crewneckSvg,
    gallery: [crewneckSvg],
    hasVariants: true,
    minOrderQty: 6,
    orderStep: 2,
    packLabel: 'پک ۶ عددی (M تا XXL)',
    bestSellerRank: 6,
    shortDescription:
      'دورس ساده و خوش‌فرم با مثلثی کلاسیک زیر یقه، دوخت تمیز و مناسب استایل کژوال روزمره.',
    fullDescription:
      'یک دورس بیسیک بدون طرح شلوغ همیشه در سبد سفارش فروشگاه‌های مدرن جایگاه ثابتی دارد. فرم ریلکس سرشانه‌ها و سرآستین کشباف استاندارد باعث می‌شود به‌سادگی با جین و کارگو ست شود. اطلاعات نمونه است.',
    variants: [
      {
        id: 'h108-navy',
        label: 'سرمه‌ای ذغالی · سری M تا XXL',
        colorName: 'سرمه‌ای ذغالی',
        colorHex: '#1e293b',
        optionGroupLabel: 'سری سایز',
        optionValue: 'M / L / XL / XXL',
        price: 620000,
        originalPrice: 760000,
        stock: 54,
        image: crewneckSvg,
      },
      {
        id: 'h108-slate',
        label: 'طوسی دودی · سری M تا XXL',
        colorName: 'طوسی دودی',
        colorHex: '#475569',
        optionGroupLabel: 'سری سایز',
        optionValue: 'M / L / XL / XXL',
        price: 620000,
        stock: 36,
        image: crewneckSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'دورس سه نخ پنبه لاکرادار' },
      { label: 'فرم تن‌خور', value: 'ریلکس فیت (Relaxed)' },
      { label: 'حداقل تعداد سفارش', value: '۶ عدد (ضریب ۲ عددی)' },
    ],
    faqs: [],
  },
  {
    id: 'popo-denim-baggy',
    title: 'شلوار جین بگ واید شست‌خورده کد P-219',
    englishModel: 'PoPo Washed Baggy Denim',
    brandName: 'PoPo Studio',
    categoryId: 'pants',
    categoryLabel: 'شلوار و کارگو',
    image: denimBaggySvg,
    gallery: [denimBaggySvg],
    hasVariants: true,
    minOrderQty: 4,
    orderStep: 2,
    packLabel: 'سری ۴ عددی (۳۰ تا ۳۶)',
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'جین دمپا گشاد ۱۳ اونس با سنگ‌شور آبی کلاسیک، دوخت زرد کنتراست و فرم ترند خیابانی.',
    fullDescription:
      'شلوار جین واید با سنگ‌شور متعادل، یکی از پرتقاضاترین آیتم‌های استریت‌استایل برای بوتیک‌هاست. فرم آزاد در ران و دمپا امکان ست‌کردن راحت با هودی اورسایز و کتانی چانکی را می‌دهد. داده‌ها نمایشی هستند.',
    variants: [
      {
        id: 'p219-iceblue',
        label: 'آبی سنگ‌شور · سری ۳۰ تا ۳۶',
        colorName: 'آبی سنگ‌شور',
        colorHex: '#4a6b8f',
        optionGroupLabel: 'سری سایز',
        optionValue: '۳۰ / ۳۲ / ۳۴ / ۳۶',
        price: 840000,
        originalPrice: 1020000,
        stock: 32,
        image: denimBaggySvg,
      },
      {
        id: 'p219-darkindigo',
        label: 'آبی نفتی تیره · سری ۳۰ تا ۳۶',
        colorName: 'آبی نفتی تیره',
        colorHex: '#1e3a5f',
        optionGroupLabel: 'سری سایز',
        optionValue: '۳۰ / ۳۲ / ۳۴ / ۳۶',
        price: 840000,
        stock: 20,
        image: denimBaggySvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'جین کتان ۱۳ اونس غیرکشسان' },
      { label: 'رنگ شست', value: 'سنگ‌شور ملایم وینتیج' },
      { label: 'حداقل تعداد سفارش', value: '۴ عدد' },
    ],
    faqs: [],
  },
  {
    id: 'popo-puffer-vest',
    title: 'جلیقه پافر پفکی یقه ایستاده کد J-311',
    englishModel: 'PoPo Matte Puffer Vest',
    brandName: 'PoPo Studio',
    categoryId: 'jackets',
    categoryLabel: 'کت و کاپشن',
    image: pufferVestSvg,
    gallery: [pufferVestSvg],
    hasVariants: false,
    minOrderQty: 4,
    orderStep: 2,
    packLabel: 'پک ۴ عددی (M تا XXL)',
    bestSellerRank: 8,
    shortDescription:
      'پافر بدون آستین مات با پشم‌شیشه سبک و گرم، زیپ سرتاسری و جیب‌های مورب مخفی.',
    fullDescription:
      'پافر جلیقه‌ای گزینه‌ای ایده‌آل برای استایل لایه‌ای روی هودی و دورس در فصل سرد است و در قفسه فروشگاه حجم نمایشی جذابی ایجاد می‌کند. مشخصات نمایشی هستند.',
    variants: [
      {
        id: 'j311-matte-black',
        label: 'مشکی مات · سری M تا XXL',
        colorName: 'مشکی مات',
        colorHex: '#17191e',
        optionGroupLabel: 'سری سایز',
        optionValue: 'M / L / XL / XXL',
        price: 760000,
        originalPrice: 920000,
        stock: 28,
        image: pufferVestSvg,
      },
    ],
    specs: [
      { label: 'رویه (نمونه)', value: 'مموری مات ضدنفوذ باد' },
      { label: 'لایه عایق', value: 'الیاف سبک حجیم' },
      { label: 'حداقل تعداد سفارش', value: '۴ عدد' },
    ],
    faqs: [],
  },
  {
    id: 'popo-polo-knit',
    title: 'پولوشرت بافت ریز یقه باز کد T-514',
    englishModel: 'PoPo Relaxed Knit Polo',
    brandName: 'PoPo Studio',
    categoryId: 'tshirts',
    categoryLabel: 'تیشرت و پولوشرت',
    image: poloKnitSvg,
    gallery: [poloKnitSvg],
    hasVariants: false,
    minOrderQty: 6,
    orderStep: 3,
    packLabel: 'پک ۶ عددی (M تا XL)',
    bestSellerRank: 9,
    shortDescription:
      'پولوشرت مدرن با بافت راه‌راه ظریف، یقه آزاد بدون دکمه و رنگ‌بندی نود و خنثی.',
    fullDescription:
      'برای تکمیل بخش کژوال و نیمه‌رسمی بوتیک‌ها، پولوشرت‌های بافت ریز با تن‌خور مرتب و رنگ‌بندی خنثی یکی از بهترین انتخاب‌های بهاره و تابستانه هستند. اطلاعات نمونه است.',
    variants: [
      {
        id: 't514-sand',
        label: 'شنی کرم · سری M تا XL',
        colorName: 'شنی کرم',
        colorHex: '#c4bcb0',
        optionGroupLabel: 'سری سایز',
        optionValue: 'M / L / XL',
        price: 490000,
        stock: 42,
        image: poloKnitSvg,
      },
    ],
    specs: [
      { label: 'جنس (نمونه)', value: 'نخ اکریلیک و پنبه بافت ریز' },
      { label: 'نوع یقه', value: 'یقه باز مینیمال' },
      { label: 'حداقل تعداد سفارش', value: '۶ عدد' },
    ],
    faqs: [],
  },
  {
    id: 'popo-cap-urban',
    title: 'کلاه کپ کتان شست‌خورده کد A-602',
    englishModel: 'PoPo Urban Dad Cap',
    brandName: 'PoPo Studio',
    categoryId: 'accessories',
    categoryLabel: 'اکسسوری و کلاه',
    image: streetCapSvg,
    gallery: [streetCapSvg],
    hasVariants: true,
    minOrderQty: 12,
    orderStep: 6,
    packLabel: 'جین ۱۲ عددی (Free Size)',
    shortDescription:
      'کلاه کپ شش‌پنل با سگک فلزی پشت سر، لبه منحنی و گلدوزی ظریف مینیمال.',
    fullDescription:
      'اکسسوری‌های سبک و پرفروش مانند کلاه کپ، میانگین سبد خرید مشتریان بوتیک و آنلاین‌شاپ را به‌سادگی افزایش می‌دهند. مشخصات و موجودی نمونه هستند.',
    variants: [
      {
        id: 'a602-black',
        label: 'مشکی ذغالی · فری‌سایز',
        colorName: 'مشکی ذغالی',
        colorHex: '#18181b',
        optionGroupLabel: 'سایز',
        optionValue: 'Free Size (تنظیم‌پذیر)',
        price: 165000,
        originalPrice: 220000,
        stock: 144,
        image: streetCapSvg,
      },
      {
        id: 'a602-pink-accent',
        label: 'سرمه‌ای دودی · فری‌سایز',
        colorName: 'سرمه‌ای دودی',
        colorHex: '#1e293b',
        optionGroupLabel: 'سایز',
        optionValue: 'Free Size (تنظیم‌پذیر)',
        price: 165000,
        stock: 96,
        image: streetCapSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کتان ۱۰۰٪ سنگ‌شور شده' },
      { label: 'سایز', value: 'فری‌سایز با بند تنظیم فلزی' },
      { label: 'حداقل تعداد سفارش', value: '۱۲ عدد (یک جین)' },
    ],
    faqs: [],
  },
  {
    id: 'popo-tote-canvas',
    title: 'ساک پارچه‌ای توت‌بگ کتان ضخیم کد A-609',
    englishModel: 'PoPo Heavy Canvas Tote',
    brandName: 'PoPo Studio',
    categoryId: 'accessories',
    categoryLabel: 'اکسسوری و کلاه',
    image: toteBagSvg,
    gallery: [toteBagSvg],
    hasVariants: false,
    minOrderQty: 12,
    orderStep: 6,
    packLabel: 'جین ۱۲ عددی (Free Size)',
    shortDescription:
      'توت‌بگ جادار با پارچه متقال ضخیم، دسته تقویت‌شده و تگ بافته‌شده مینیمال.',
    fullDescription:
      'توت‌بگ‌های کتان ضخیم علاوه بر فروش به‌عنوان اکسسوری روزمره، گزینه‌ای عالی برای بسته‌بندی اختصاصی خریدهای بوتیک شما هستند. اطلاعات نمونه است.',
    variants: [
      {
        id: 'a609-natural',
        label: 'کرم طبیعی · تک‌سایز',
        colorName: 'کرم طبیعی',
        colorHex: '#ddd6c9',
        optionGroupLabel: 'ابعاد',
        optionValue: '38 × 42 cm',
        price: 145000,
        stock: 120,
        image: toteBagSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کتان متقال ضخیم' },
      { label: 'ابعاد حدودی', value: '۳۸ در ۴۲ سانتی‌متر' },
      { label: 'حداقل تعداد سفارش', value: '۱۲ عدد' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
