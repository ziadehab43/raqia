export type Language = 'ar' | 'en';

export type ColorId = 'gold' | 'silver' | 'rose-gold';

export type ProductBadge = 'bestseller' | 'new' | 'sale';

export interface ColorVariant {
  id: ColorId;
  nameAr: string;
  nameEn: string;
  hex: string;
}

export interface CategoryItem {
  id: string;
  nameAr: string;
  nameEn: string;
  order?: number;
}

export interface Product {
  id: string;
  nameAr: string;
  nameEn: string;
  category: string; // Dynamic category id
  price: number;
  oldPrice?: number;
  discountPercentage?: number;
  badge?: ProductBadge;
  image: string;
  descriptionAr: string;
  descriptionEn: string;
  specsAr: string[];
  specsEn: string[];
  colors: ColorId[];
  inStock: boolean;
  createdAt?: number;
}

export interface CartItem {
  product: Product;
  color: ColorId;
  quantity: number;
}

export interface CheckoutFormData {
  fullName: string;
  governorate: string;
  address: string;
  notes: string;
}

export interface ReviewItem {
  id: string;
  nameAr: string;
  nameEn: string;
  cityAr: string;
  cityEn: string;
  rating: number;
  commentAr: string;
  commentEn: string;
  productAr: string;
  productEn: string;
  createdAt?: number;
}

export interface FaqItem {
  id: string;
  questionAr: string;
  questionEn: string;
  answerAr: string;
  answerEn: string;
}

export interface StoreSettings {
  whatsappNumber: string; // e.g. '201043142069'
  instagramUrl: string;
  tiktokUrl: string;
  promoBannerAr: string;
  promoBannerEn: string;
  shippingRates: Record<string, number>;
}
