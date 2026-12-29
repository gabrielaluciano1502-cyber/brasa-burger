export type CategoryId = 'todos' | 'hamburgueres' | 'combos' | 'porcoes' | 'bebidas';

export type ProductCategory = Exclude<CategoryId, 'todos'>;

export type VisualVariant =
  | 'crispy-chicken'
  | 'veggie'
  | 'combo-classico'
  | 'combo-supreme'
  | 'combo-duplo'
  | 'fries-p'
  | 'fries-g'
  | 'onion-rings'
  | 'coca-cola'
  | 'guarana'
  | 'coca-zero'
  | 'agua'
  | 'milkshake-morango';

export interface Addon {
  id: string;
  name: string;
  price: number;
  categories: ProductCategory[];
}

export interface MenuItem {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  price: number;
  popular?: boolean;
  /** Generated high-resolution photo path when available */
  image?: string;
  /** Unique artisan SVG visual variant for items without a photo slot */
  visualVariant?: VisualVariant;
  /** Short ingredient or serving detail shown subtly inside customization */
  servingNote?: string;
  /** Subtle corner label when sharing a photo across portion sizes (e.g. P · 150g) */
  sizeTag?: string;
  /** Optional subtle zoom class for distinguishing portion size visually */
  imageZoom?: boolean;
}

export interface SelectedAddon {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  name: string;
  category: ProductCategory;
  basePrice: number;
  image?: string;
  visualVariant?: VisualVariant;
  quantity: number;
  addons: SelectedAddon[];
  notes: string;
}

export type FulfillmentMode = 'retirada' | 'entrega';
export type PaymentMethod = 'pix' | 'cartao' | 'dinheiro';

export interface CheckoutForm {
  customerName: string;
  fulfillment: FulfillmentMode;
  street: string;
  neighborhood: string;
  complement: string;
  payment: PaymentMethod;
  changeFor: string;
  notes: string;
}
