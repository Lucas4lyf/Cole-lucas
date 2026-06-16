import { Product, Bundle, Persona } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 's26-ultra',
    name: 'Galaxy S26 Ultra',
    tagline: 'Epic, Just Like That.',
    rating: 4.9,
    reviewCount: 4892,
    basePrice: 1199.99,
    category: 'mobile',
    colors: [
      { name: 'Titanium Slate', hex: '#3C4043', desc: 'Sleek dark titanium with matte finish' },
      { name: 'Titanium Yellow', hex: '#ECC94B', desc: 'Warm natural metal hue' },
      { name: 'Titanium Violet', hex: '#6B46C1', desc: 'Deep luxurious regal purple' },
      { name: 'Titanium Silver', hex: '#E2E8F0', desc: 'Pure metallic cybernetic sheen' }
    ],
    storageOptions: [
      { size: '256GB', priceSurcharge: 0 },
      { size: '512GB', priceSurcharge: 120 },
      { size: '1TB', priceSurcharge: 320 }
    ],
    carriers: [
      { name: 'Unlocked', discount: 0 },
      { name: 'Verizon', discount: 150 },
      { name: 'T-Mobile', discount: 180 },
      { name: 'AT&T', discount: 120 }
    ],
    specs: [
      { label: 'Camera', value: '200MP Ultra Portrait Pro + 50x Telephoto' },
      { label: 'Processor', value: 'Snapdragon 8 Gen 5 for Galaxy (4nm, AI-optimized)' },
      { label: 'Battery', value: '5,500 mAh with 45W Fast Charging' },
      { label: 'Display', value: '6.9" Dynamic AMOLED 2X, QHD+ (1Hz-144Hz Adaptive)' },
      { label: 'S-Pen', value: 'Embedded low-latency stylus (2.8ms)' },
      { label: 'Security', value: 'Samsung Knox Matrix (On-Device Vault)' }
    ],
    image: '#3C4043'
  },
  {
    id: 'neo-qled-8k',
    name: '85" Neo QLED 8K Smart TV (QN900D)',
    tagline: 'See the absolute brilliance of 8K AI Upscaling.',
    rating: 4.8,
    reviewCount: 312,
    basePrice: 4299.99,
    category: 'tv-audio',
    colors: [
      { name: 'Infinity Metal', hex: '#A0AEC0', desc: 'Ultra-thin bezel-less steel' }
    ],
    storageOptions: [],
    specs: [
      { label: 'Resolution', value: 'Real 8K Resolution (7,680 x 4,320)' },
      { label: 'AI Upscaler', value: 'NQ8 AI Gen3 Processor with 512 Neural Networks' },
      { label: 'Audio', value: 'Dolby Atmos 9.2.4ch Sound Stage Built-in' },
      { label: 'Contrast', value: 'Quantum Matrix Technology Pro (Mini-LED)' }
    ],
    image: '#2D3748'
  },
  {
    id: 'bespoke-refrigerator',
    name: 'Bespoke 4-Door Flex Refrigerator',
    tagline: 'Customized panels with next-gen Family Hub+ screen.',
    rating: 4.7,
    reviewCount: 840,
    basePrice: 2899.99,
    category: 'appliances',
    colors: [
      { name: 'Matte Charcoal / White Glass', hex: '#4A5568', desc: 'Perfect architectural split' },
      { name: 'Emerald / Navy-Stripe', hex: '#2C5282', desc: 'Rich custom vibrant pairing' }
    ],
    specs: [
      { label: 'Family Hub', value: '32" Touchscreen display running SmartThings Home' },
      { label: 'Beverage Center', value: 'Internal AutoFill water pitcher & premium dual-ice maker' },
      { label: 'FlexZone', value: 'Adjustable temperature cabinet transitioning from freeze to chill' }
    ],
    image: '#718096'
  },
  {
    id: 'knox-suite',
    name: 'Samsung Knox Suite (Cloud Enterprise)',
    tagline: 'The gold standard in enterprise mobile security and management.',
    rating: 5.0,
    reviewCount: 95,
    basePrice: 49.99, // Per seat/year
    category: 'enterprise',
    colors: [
      { name: 'Knox Navy', hex: '#1A365D', desc: 'Military grade encrypted architecture' }
    ],
    specs: [
      { label: 'Security', value: 'EAL5+ certified hardware-backed vault' },
      { label: 'Management', value: 'Zero-touch dynamic enrollment & automated OS updates' },
      { label: 'Deployment', value: 'Over-the-air containerized work profiles' }
    ],
    enterpriseSpecs: {
      certifications: ['Common Criteria EAL5+', 'FIPS 140-2 Level 2', 'DoD APL Listed'],
      useCase: 'Secure government, clinical healthcare, and high-security fintech deployments.',
      whitepaperUrl: 'Securing_Global_Fleets_Knox_v6.pdf'
    },
    image: '#1A365D'
  }
];

export const BUNDLES: Bundle[] = [
  {
    id: 'ultimate-entertainment-bundle',
    name: 'Ultra Cinematic TV & Soundbar Bundle',
    products: ['neo-qled-8k'],
    discountPercentage: 15,
    originalPrice: 4999.98, // TV + Soundbar $699.99
    bundlePrice: 4249.98,
    description: 'Elevate your system with the Q-Series Dolby Atmos Soundbar'
  },
  {
    id: 'galaxy-ecosystem-bundle',
    name: 'Unstoppable Galaxy Ecosystem Bundle',
    products: ['s26-ultra'],
    discountPercentage: 20,
    originalPrice: 1549.97, // Phone + Galaxy Watch7 ($299) + Buds3 ($50)
    bundlePrice: 1239.97,
    description: 'S26 Ultra paired with Galaxy Watch7 + Galaxy Buds3 Pro'
  }
];

export const PERSONAS: Persona[] = [
  {
    id: 'spec_hunter',
    name: 'The Spec Hunter',
    tagline: 'Low-Friction & Tech-Focused',
    description: 'Requires technical parameter deep dives, lightning fast trade-in estimations, and direct specifications comparison to evaluate cash-value advantages.',
    preferredCategories: ['mobile', 'tv-audio'],
    conversionMultiplier: 1.15
  },
  {
    id: 'ecosystem_builder',
    name: 'The Ecosystem Builder',
    tagline: 'Bundle & Interoperability Focused',
    description: 'Envisioning full-home lifestyle synchronization. Highly receptive to curated TV + Soundbar or Appliance + Ecosystem discounts.',
    preferredCategories: ['mobile', 'tv-audio', 'appliances'],
    conversionMultiplier: 1.25
  },
  {
    id: 'enterprise_buyer',
    name: 'The Enterprise Buyer',
    tagline: 'Security & Lead-Generation Minded',
    description: 'Interested in cybersecurity certification matrices, volume licensing options, direct RFPs, and access to dynamic downloadable whitepapers.',
    preferredCategories: ['enterprise', 'computing'],
    conversionMultiplier: 0.95
  }
];
