export interface Product {
  id: string;
  name: string;
  tagline: string;
  rating: number;
  reviewCount: number;
  basePrice: number;
  category: 'mobile' | 'tv-audio' | 'appliances' | 'computing' | 'enterprise';
  colors: { name: string; hex: string; desc: string }[];
  storageOptions?: { size: string; priceSurcharge: number }[];
  carriers?: { name: string; discount: number }[];
  specs: { label: string; value: string }[];
  image: string; // fallback SVG representation descriptor/color
  enterpriseSpecs?: {
    certifications: string[];
    useCase: string;
    whitepaperUrl: string;
  };
}

export interface Bundle {
  id: string;
  name: string;
  products: string[]; // Product IDs
  discountPercentage: number;
  originalPrice: number;
  bundlePrice: number;
  description: string;
}

export interface Persona {
  id: 'spec_hunter' | 'ecosystem_builder' | 'enterprise_buyer';
  name: string;
  tagline: string;
  description: string;
  preferredCategories: string[];
  conversionMultiplier: number;
}

export interface CartItem {
  product: Product;
  selectedColor: string;
  selectedStorage?: string;
  selectedCarrier?: string;
  tradeInDevice?: {
    model: string;
    condition: 'working' | 'damaged';
    value: number;
  };
  quantity: number;
}

export interface AbTest {
  id: string;
  name: string;
  description: string;
  variants: {
    id: string;
    label: string;
    conversionEffect: number; // multiplier
  }[];
  activeVariantId: string;
}

export interface FunnelData {
  stage: string;
  visitors: number;
  conversionRate: number;
}
