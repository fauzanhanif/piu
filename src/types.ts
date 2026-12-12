export type MenuCategory = 'matcha' | 'non_matcha' | 'snacks';

export interface DrinkOption {
  id: string;
  label: string;
  note?: string;
  extraPrice: number;
}

export interface MenuItem {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<MenuCategory, 'snacks'>;
  categoryLabel: string;
  basePrice: number;
  description: string;
  fullDescription?: string;
  tastingNotes: string;
  image?: string;
  imageAlt?: string;
  imageClassName?: string;
  badgeText?: string;
  hasMilk: boolean;
  sugarType: 'matcha' | 'chocolate' | 'none';
  isCoffee?: boolean;
}

export interface CartItem {
  productId: string;
  variantId: string;
  name: string;
  variantLabel: string;
  unitPrice: number;
  image?: string;
  imageAlt?: string;
  imageClassName?: string;
  quantity: number;
}

export interface ShippingOption {
  id: 'pickup' | 'instant' | 'sameday';
  name: string;
  eta: string;
  baseCost: number;
}

export type PaymentCategory = 'qris' | 'va' | 'ewallet' | 'card';
export type BankCode = 'BCA' | 'Mandiri' | 'BNI' | 'BRI';
export type EWalletCode = 'GoPay' | 'OVO' | 'ShopeePay' | 'DANA';

export interface CustomerDetails {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  notes?: string;
}

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  status: 'Lunas — Sedang Diracik' | 'Siap Diambil / Dikirim';
  customer: CustomerDetails;
  shipping: {
    id: string;
    name: string;
    eta: string;
    cost: number;
  };
  payment: {
    category: PaymentCategory;
    label: string;
    referenceCode: string;
  };
  items: CartItem[];
  subtotal: number;
  discount: number;
  promoCode?: string;
  total: number;
}
