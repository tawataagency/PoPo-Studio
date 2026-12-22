export type CategoryId =
  | 'all'
  | 'hoodies'
  | 'tshirts'
  | 'pants'
  | 'jackets'
  | 'sets'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام مدل‌های عمده پوشاک مدرن، اسپرت و کژوال پوپو استودیو',
  },
  {
    id: 'hoodies',
    title: 'هودی و دورس',
    shortTitle: 'هودی و دورس',
    description: 'هودی‌های اورسایز نخ‌پنبه و دورس‌های ضخیم ترند فصل',
  },
  {
    id: 'tshirts',
    title: 'تیشرت و پولوشرت',
    shortTitle: 'تیشرت',
    description: 'تیشرت‌های باکسی سنگین‌وزن و پولوشرت‌های بافت کژوال',
  },
  {
    id: 'pants',
    title: 'شلوار و کارگو',
    shortTitle: 'شلوار',
    description: 'شلوار کارگو کتان بگ و جین‌های شست‌خورده واید',
  },
  {
    id: 'jackets',
    title: 'کت و کاپشن',
    shortTitle: 'کت و کاپشن',
    description: 'بامبر جکت‌های شهری و جلیقه‌های پافر مینیمال',
  },
  {
    id: 'sets',
    title: 'ست اسپرت و کژوال',
    shortTitle: 'ست‌ها',
    description: 'ست‌های دوتکه دورس و اسلش آماده فروش در بوتیک‌ها',
  },
  {
    id: 'accessories',
    title: 'اکسسوری و کلاه',
    shortTitle: 'اکسسوری',
    description: 'کلاه‌های کپ شهری و ساک‌های پارچه‌ای کتان ضخیم',
  },
];
