// Central domain types for Honey Heaven.
// Keep these in sync with the mock data files in lib/data/*.

export type ProductCategory = "honey" | "bee-products" | "gift-sets";

export type ProductBadge =
  | "Best Seller"
  | "Limited Batch"
  | "Organic Certified"
  | "New Harvest";

/** Collections are used to build the homepage's horizontal-scroll rows. */
export type ProductCollection = "bestsellers" | "gift-sets" | "new-harvest";

/** Tags used by the Honey Finder quiz to score/recommend products. */
export type QuizTag =
  | "mild"
  | "floral"
  | "strong"
  | "dark"
  | "for-tea"
  | "for-gifting"
  | "everyday"
  | "wellness";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number; // EUR
  weight: string; // e.g. "250g", "3 x 200g"
  shortDescription: string;
  longDescription: string;
  origin: string; // e.g. "Harvested in the hills of Dalmatia"
  nutrition?: string; // short freeform nutrition/usage note
  badges?: ProductBadge[];
  images: string[]; // remote placeholder URLs, index 0 is the primary image
  inStock: boolean;
  collections: ProductCollection[];
  quizTags?: QuizTag[];
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export type DeliveryMethod = "pickup" | "delivery";
export type PaymentMethod = "cash-on-delivery" | "card-demo";

export interface ShippingAddress {
  street: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface Order {
  orderNumber: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  customer: {
    name: string;
    email: string;
    phone?: string;
  };
  deliveryMethod: DeliveryMethod;
  shippingAddress?: ShippingAddress;
  paymentMethod: PaymentMethod;
  createdAt: string; // ISO date string
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string[]; // array of paragraphs
  category: string;
  author: string;
  date: string; // ISO date string
  coverImage: string;
  readTime: string; // e.g. "4 min read"
  /** Optional embedded video (real footage), rendered after the first
   * paragraph on the post detail page. Click-to-play, never autoplayed. */
  video?: {
    src: string;
    poster: string;
    caption: string;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  location?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  quote: string;
  /** No customer photography exists — rendered as an initials badge instead
   * of a stock/placeholder headshot. See TestimonialCarousel. */
}

export interface QuizOption {
  label: string;
  tags: QuizTag[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
}
