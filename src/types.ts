export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  featured: boolean;
  price: number;
  originalPrice: number;
  discountPercentage?: number;
  discountPercent?: number;
  flavor: string;
  flavors: string[];
  puffCount: number | null;
  nicotineStrength: string;
  stockStatus: string;
  image: string;
  description: string;
  features: string[];
  specifications: Record<string, string>;
  faqs: ProductFaq[];
}

export interface BagItem {
  product: Product;
  flavor: string;
  quantity: number;
}

export interface BlogArticle {
  slug: string;
  category: string;
  title: string;
  date: string;
  readTime: string;
  author: string;
  toc: { id: string; label: string }[];
  bodyHtml: string;
}

export interface CollectionMeta {
  h1: string;
  descHtml: string;
  faqCards: { q: string; a: string }[];
}

export interface InfoPageData {
  title: string;
  bodyHtml: string;
  faqCards: { q: string; a: string }[];
}

export interface SiteSettings {
  storeName: string;
  storeSubline: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  email: string;
  address: string;
  freeDeliveryThreshold: number;
  expressDeliveryFee: number;
  topMarqueeText: string;
  darkMarqueeText: string;
}

export type OrderStatus =
  | "Pending WhatsApp"
  | "QR Photo Sent"
  | "Out for Delivery"
  | "Delivered"
  | "Cancelled";

export interface AdminOrderItem {
  productId: string;
  name: string;
  flavor: string;
  quantity: number;
  price: number;
}

export interface AdminOrder {
  id: string;
  createdAt: string;
  customerName: string;
  area: string;
  address: string;
  items: AdminOrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  source: "Order Bag" | "Manual";
}
