import React, { useState, useEffect, useRef } from 'react';
import { Star, ShieldAlert, Sparkles, Check, Truck, RefreshCw, Layers, ShieldCheck, Download, Share2, HelpCircle, Smartphone, ShoppingBag } from 'lucide-react';
import { Product, Bundle, CartItem } from '../types';
import { BUNDLES, PRODUCTS } from '../data/products';

interface ProductPageProps {
  product: Product;
  activePersonaId: string;
  onAddToCart: (item: CartItem) => void;
  onOpenEnterpriseContact: () => void;
  onTriggerEvent: (category: string, action: string, label: string) => void;
}

export default function ProductPage({
  product,
  activePersonaId,
  onAddToCart,
  onOpenEnterpriseContact,
  onTriggerEvent,
}: ProductPageProps) {
  // Configurator options state
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');
  const [selectedStorage, setSelectedStorage] = useState(product.storageOptions?.[0]?.size || '');
  const [selectedCarrier, setSelectedCarrier] = useState(product.carriers?.[0]?.name || '');

  // Trade-in state
  const [hasTradeIn, setHasTradeIn] = useState(false);
  const [tradeInModel, setTradeInModel] = useState('s25-ultra');
  const [tradeInCondition, setTradeInCondition] = useState<'working' | 'damaged'>('working');

  // Specs compare toggle
  const [compareWithDevice, setCompareWithDevice] = useState('competitor-iph');
  const [showKeynote, setShowKeynote] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  // Auto scroll to spec compare
  const specsRef = useRef<HTMLDivElement>(null);

  // Watch product changes
  useEffect(() => {
    if (product.colors.length > 0) {
      setSelectedColor(product.colors[0].name);
    }
    if (product.storageOptions && product.storageOptions.length > 0) {
      setSelectedStorage(product.storageOptions[0].size);
    } else {
      setSelectedStorage('');
    }
    if (product.carriers && product.carriers.length > 0) {
      setSelectedCarrier(product.carriers[0].name);
    } else {
      setSelectedCarrier('');
    }
    setHasTradeIn(false);
  }, [product]);

  // Pricing calculations
  const colorSpec = product.colors.find((c) => c.name === selectedColor);
  const storageSpec = product.storageOptions?.find((s) => s.size === selectedStorage);
  const carrierSpec = product.carriers?.find((cr) => cr.name === selectedCarrier);

  const basePrice = product.basePrice;
  const storageSurcharge = storageSpec?.priceSurcharge || 0;
  const carrierDiscount = carrierSpec?.discount || 0;

  // Real-time trade-in evaluator values (Subtracts instantly from total cost)
  const getTradeInValue = () => {
    if (!hasTradeIn) return 0;
    let val = 0;
    switch (tradeInModel) {
      case 's25-ultra': val = 800; break;
      case 's24-ultra': val = 600; break;
      case 's23-ultra': val = 450; break;
      case 'iphone15-pm': val = 620; break;
      case 'pixel9-pro': val = 500; break;
      default: val = 150;
    }
    if (tradeInCondition === 'damaged') {
      val = Math.round(val * 0.4); // 60% reduction
    }
    return val;
  };

  const tradeInValue = getTradeInValue();
  const totalPriceBeforeTradeIn = Math.max(0, basePrice + storageSurcharge - carrierDiscount);
  const finalPrice = Math.max(0, totalPriceBeforeTradeIn - tradeInValue);

  // Monthly financing (BNPL) equivalent estimate
  const monthlyFinancePrice = (finalPrice / 36).toFixed(2);

  // Upsell options bundle
  const associatedBundle = BUNDLES.find((b) => b.products.includes(product.id));

  // Specs comparison dataset (Spec Hunter view)
  const compareData: Record<string, Record<string, string>> = {
    's26-ultra': {
      'processor': 'Snapdragon 8 Gen 5 for Galaxy (4nm, NPU-optimised)',
      'camera': '200MP Quad Pro System with 50x Optical zoom stability',
      'display': '6.9" Quad HD+ Dynamic AMOLED 2X Display with 144Hz',
      'battery': '5500 mAh with ultra 45W supercharging',
      'security': 'Knox Matrix hardware compartmentalization',
    },
    'competitor-iph': {
      'processor': 'Apple A19 Pro Neural Bionic (3nm)',
      'camera': '48MP Triple-Lens camera with 5x telephoto optical',
      'display': '6.7" OLED Super Retina XDR with 120Hz system',
      'battery': '4400 mAh with 25W standard charging system',
      'security': 'Secure Enclave on-chip isolated system',
    }
  };

  // Handler for adding to basket
  const handleAddToBasket = () => {
    const item: CartItem = {
      product,
      selectedColor,
      selectedStorage: selectedStorage || undefined,
      selectedCarrier: selectedCarrier || undefined,
      tradeInDevice: hasTradeIn
        ? {
            model: tradeInModel,
            condition: tradeInCondition,
            value: tradeInValue,
          }
        : undefined,
      quantity: 1,
    };
    onAddToCart(item);
    onTriggerEvent('E-commerce', 'Add To Cart', `${product.name} (Color: ${selectedColor})`);
  };

  const scrollToSpecs = () => {
    specsRef.current?.scrollIntoView({ behavior: 'smooth' });
    onTriggerEvent('UX', 'Anchor Click', 'Scroll To Specs');
  };

  return (
    <div className="bg-white pb-24 relative">
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white px-5 py-3 rounded-full shadow-xl text-xs font-bold tracking-wide flex items-center gap-2 border border-slate-800 animate-in fade-in slide-in-from-top-4 duration-305">
          <Sparkles className="h-4.5 w-4.5 text-blue-400" />
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="ml-2 hover:opacity-80 text-[10px] uppercase font-bold text-slate-400">Dismiss</button>
        </div>
      )}

      {/* ABOVE-THE-FOLD PRIMARY GRID */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <nav className="flex space-x-2 text-[11px] uppercase tracking-wider font-bold text-slate-400 mb-6 font-sans">
          <a href="#" className="hover:text-slate-600 transition-colors">Home</a>
          <span>/</span>
          <a href="#" className="hover:text-slate-600 transition-colors capitalize">{product.category}</a>
          <span>/</span>
          <span className="text-slate-850">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* LEFT: Premium Launch Media Block & Interactive Visual feedback */}
          <div className="sticky top-24 space-y-6">
            
            {/* Main Visual Display Card */}
            <div
              id="product-hero-color-stage"
              className="relative aspect-square rounded-2xl border border-zinc-200 bg-white shadow-lg overflow-hidden flex flex-col items-center justify-center p-8 transition-transform duration-500 hover:scale-[1.01]"
            >
              {/* Floating micro-badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 border border-zinc-700 px-3 py-1 text-[10px] font-black tracking-wider text-white uppercase shadow-sm">
                  <Sparkles className="h-3 w-3 text-cyan-400" />
                  Galaxy AI Secured
                </span>
                {hasTradeIn && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3 py-1 text-[10px] font-bold text-white shadow-sm">
                    -${tradeInValue} Applied
                  </span>
                )}
              </div>

              {/* Dynamic device visual background representing selected configuration */}
              <div
                className="w-52 h-52 rounded-2xl flex flex-col items-center justify-between p-6 transition-all duration-300 shadow-2xl relative"
                style={{
                  backgroundColor: colorSpec?.hex || '#1a1a1a',
                  border: '4px solid #DFE3E6'
                }}
              >
                {/* Simulated screen reflection lines or camera module inside */}
                <div className="w-10 h-10 rounded-full border border-white/20 bg-black/40 flex flex-col justify-around p-1">
                  <div className="w-2 h-2 rounded-full bg-zinc-700/80 mx-auto"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-zinc-600/80 mx-auto"></div>
                </div>

                <div className="text-center">
                  <div className="text-[10px] font-black font-sans text-white/50 tracking-widest">
                    S26 ULTRA
                  </div>
                  <div className="text-[8px] font-mono text-white/40 tracking-wider">
                    {selectedStorage || '8K UHD Screen'}
                  </div>
                </div>

                {/* Simulated stylus S-Pen placeholder */}
                {product.id === 's26-ultra' && (
                  <div className="absolute right-3 bottom-3 w-1.5 h-12 rounded-t bg-black/60 border border-white/30"></div>
                )}
              </div>

              {/* Underneath Description based on Selected configuration */}
              <div className="mt-8 text-center text-xs text-zinc-500 font-sans max-w-sm">
                Active config:{' '}
                <strong className="text-zinc-800">{selectedColor}</strong>
                {selectedStorage && (
                  <span>
                    {' '}
                    + <strong className="text-zinc-800">{selectedStorage}</strong>
                  </span>
                )}{' '}
                {selectedCarrier && (
                  <span>
                    {' '}
                    bonded on <strong className="text-indigo-600 font-bold">{selectedCarrier} Network</strong>
                  </span>
                )}
              </div>

              {/* Watch Video CTA in viewport toggle */}
              <button
                id="watch-keynote-button"
                onClick={() => {
                  setShowKeynote(!showKeynote);
                  onTriggerEvent('PDP', 'Watch Keynote Toggle', product.name);
                }}
                className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-zinc-100 hover:bg-zinc-200 px-3 py-1.5 text-xs font-bold text-zinc-800 transition"
              >
                <Layers className="h-3.5 w-3.5 text-blue-600" />
                {showKeynote ? 'Close Demo' : 'Watch Keynote Demo'}
              </button>
            </div>

            {/* Video Keynote Player integration simulation */}
            {showKeynote && (
              <div className="rounded-xl border border-zinc-200 bg-black p-4 text-white shadow-inner animate-in fade-in duration-300">
                <div className="flex items-center justify-between text-xs text-zinc-400 mb-2">
                  <span className="font-bold flex items-center gap-1 text-cyan-400">
                    <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
                    Live Broadcast Simulation
                  </span>
                  <span>Audio: True Dolby Atmos 7.1</span>
                </div>
                {/* Simple HTML embed simulation using beautiful styling */}
                <div className="aspect-video bg-zinc-900 rounded-lg flex flex-col justify-center items-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/30 to-purple-900/30"></div>
                  <Smartphone className="h-12 w-12 text-white animate-bounce mb-2" />
                  <span className="text-sm font-semibold font-sans">
                    Unboxing Galaxy S26 Ultra Dual-SIM
                  </span>
                  <span className="text-xs text-zinc-400 mt-1">
                    Demo showcasing camera resolution & adaptive display
                  </span>
                </div>
              </div>
            )}

            {/* Trust highlights directly integrated in PDP viewport */}
            <div className="grid grid-cols-3 gap-3">
              <div className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-white p-3 shadow-sm">
                <Truck className="h-5 w-5 text-blue-500" />
                <div>
                  <div className="text-[11px] font-extrabold text-zinc-900">FREE SHIPPING</div>
                  <div className="text-[9px] text-zinc-500 leading-none">Delivered to door</div>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-white p-3 shadow-sm">
                <RefreshCw className="h-5 w-5 text-emerald-500" />
                <div>
                  <div className="text-[11px] font-extrabold text-zinc-900">30-DAY RETURN</div>
                  <div className="text-[9px] text-zinc-500 leading-none">Hassle-free swap</div>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-white p-3 shadow-sm">
                <ShieldCheck className="h-5 w-5 text-cyan-500" />
                <div>
                  <div className="text-[11px] font-extrabold text-zinc-900">SAMSUNG PRO</div>
                  <div className="text-[9px] text-zinc-500 leading-none">2-Year Warranty</div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Above-The-Fold (ATF) Conversion Form & Configurator */}
          <div className="space-y-8">
            <div>
              {/* Product Badges */}
              <div className="flex items-center gap-2">
                <span className="inline-flex rounded-full bg-blue-100 text-blue-900 px-2.5 py-0.5 text-xs font-black uppercase tracking-wider">
                  Flagship Selection
                </span>
                {product.category === 'enterprise' && (
                  <span className="inline-flex rounded-full bg-cyan-100 text-cyan-950 px-2.5 py-0.5 text-xs font-bold">
                    Knox Endorsed
                  </span>
                )}
              </div>

              {/* H1 - Bold benefit-driven value prop */}
              <h1 id="pdp-h1-header" className="font-sans text-3xl font-black tracking-tight text-zinc-900 sm:text-4xl mt-3 leading-tight">
                {product.name}
              </h1>

              {/* Social Proof Integration (Directly below H1) */}
              <div className="flex items-center gap-3 mt-3.5">
                <div className="flex items-center text-amber-400">
                  <Star className="h-4 w-4 fill-current text-amber-400" />
                  <Star className="h-4 w-4 fill-current text-amber-400" />
                  <Star className="h-4 w-4 fill-current text-amber-400" />
                  <Star className="h-4 w-4 fill-current text-amber-400" />
                  <Star className="h-4 w-4 fill-current text-amber-400" />
                </div>
                <span className="text-sm font-semibold text-zinc-800">
                  {product.rating} Star Rating
                </span>
                <span className="text-xs text-zinc-400 font-medium">
                  ({product.reviewCount} Verified Buyer Reviews)
                </span>
              </div>

              <p className="text-base text-zinc-600 mt-4 leading-relaxed italic border-l-2 border-zinc-300 pl-3">
                &ldquo;{product.tagline}&rdquo;
              </p>
            </div>

            {/* DYNAMIC CONFIGURATORS */}
            {product.colors.length > 0 && (
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-zinc-400 uppercase tracking-wider">
                    Step 1: Color selection
                  </span>
                  <span className="font-semibold text-zinc-800">{selectedColor}</span>
                </div>
                <div className="flex gap-2">
                  {product.colors.map((color) => {
                    const isSelected = color.name === selectedColor;
                    return (
                      <button
                        key={color.name}
                        id={`color-toggle-${color.name.toLowerCase().replace(/\s+/g, '-')}`}
                        onClick={() => {
                          setSelectedColor(color.name);
                          onTriggerEvent('PDP', 'Configurator Color', color.name);
                        }}
                        style={{ backgroundColor: color.hex }}
                        className={`h-9 w-9 rounded-full ring-2 ring-offset-2 transition-all ${
                          isSelected ? 'ring-black scale-110 shadow-md' : 'ring-transparent hover:ring-zinc-400'
                        }`}
                        title={color.name}
                      >
                        {isSelected && <Check className="mx-auto h-4 w-4 text-white drop-shadow-md" />}
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-zinc-400 italic">
                  {colorSpec?.desc}
                </p>
              </div>
            )}

            {product.storageOptions && product.storageOptions.length > 0 && (
              <div className="space-y-3">
                <span className="block text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  Step 2: Storage Size
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {product.storageOptions.map((opt) => {
                    const isSelected = opt.size === selectedStorage;
                    return (
                      <button
                        key={opt.size}
                        id={`storage-toggle-${opt.size.toLowerCase()}`}
                        onClick={() => {
                          setSelectedStorage(opt.size);
                          onTriggerEvent('PDP', 'Configurator Storage', opt.size);
                        }}
                        className={`border rounded-xl p-3 text-left transition-all ${
                          isSelected
                            ? 'border-zinc-900 bg-white ring-1 ring-zinc-900'
                            : 'border-zinc-200 bg-white hover:border-zinc-400'
                        }`}
                      >
                        <div className="text-sm font-extrabold text-zinc-900">{opt.size}</div>
                        <div className="text-xs text-zinc-500 mt-1">
                          {opt.priceSurcharge === 0 ? 'No upgrade charge' : `+$${opt.priceSurcharge}`}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {product.carriers && product.carriers.length > 0 && (
              <div className="space-y-3">
                <span className="block text-xs font-bold text-zinc-400 uppercase tracking-wider">
                  Step 3: Carrier Configuration
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {product.carriers.map((c) => {
                    const isSelected = c.name === selectedCarrier;
                    return (
                      <button
                        key={c.name}
                        id={`carrier-toggle-${c.name.toLowerCase()}`}
                        onClick={() => {
                          setSelectedCarrier(c.name);
                          onTriggerEvent('PDP', 'Configurator Carrier', c.name);
                        }}
                        className={`border rounded-xl p-2.5 text-center transition-all ${
                          isSelected
                            ? 'border-indigo-600 bg-indigo-50/20 ring-1 ring-indigo-600'
                            : 'border-zinc-200 bg-white hover:border-zinc-400'
                        }`}
                      >
                        <div className="text-xs font-bold text-zinc-900">{c.name}</div>
                        {c.discount > 0 && (
                          <div className="text-[10px] text-green-600 font-extrabold mt-0.5">
                            Save ${c.discount}*
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* FRICTION-REDUCING UPGRADE MODULE (Trade-in instant subtraction) */}
            {product.category === 'mobile' && (
              <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1.5 uppercase font-bold text-xs tracking-wider text-zinc-900">
                    <RefreshCw className="h-4 w-4 text-indigo-600" />
                    Friction-Reducing Trade-In Upgrade
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      id="trade-in-toggle-checkbox"
                      checked={hasTradeIn}
                      onChange={(e) => {
                        setHasTradeIn(e.target.checked);
                        onTriggerEvent('PDP', 'Trade In Toggle', e.target.checked.toString());
                      }}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-zinc-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                  </label>
                </div>

                {hasTradeIn ? (
                  <div className="space-y-4 border-t border-zinc-100 pt-3 animate-in slide-in-from-top-3 duration-200">
                    <div>
                      <span className="block text-[11px] font-bold text-zinc-400 uppercase mb-2">
                        Select device to trade in & save up to $800:
                      </span>
                      <select
                        id="trade-in-device-dropdown"
                        value={tradeInModel}
                        onChange={(e) => setTradeInModel(e.target.value)}
                        className="w-full text-xs font-semibold rounded-xl border border-zinc-300 p-2.5 bg-white text-zinc-950 focus:border-zinc-800"
                      >
                        <option value="s25-ultra">Galaxy S25 Ultra (Max Credit $800)</option>
                        <option value="s24-ultra">Galaxy S24 Ultra (Credit $600)</option>
                        <option value="s23-ultra">Galaxy S23 Ultra (Credit $450)</option>
                        <option value="iphone15-pm">Apple iPhone 15 Pro Max (Credit $620)</option>
                        <option value="pixel9-pro">Google Pixel 9 Pro (Credit $500)</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <button
                        onClick={() => setTradeInCondition('working')}
                        className={`text-xs font-bold p-2.5 rounded-xl border transition-all ${
                          tradeInCondition === 'working'
                            ? 'border-emerald-600 bg-emerald-50/10 text-emerald-800 ring-1 ring-emerald-600'
                            : 'border-zinc-200 hover:border-zinc-300 bg-white'
                        }`}
                      >
                        Device Works Fully
                      </button>
                      <button
                        onClick={() => setTradeInCondition('damaged')}
                        className={`text-xs font-semibold p-2.5 rounded-xl border transition-all ${
                          tradeInCondition === 'damaged'
                            ? 'border-red-600 bg-red-50/10 text-red-800 ring-1 ring-red-600'
                            : 'border-zinc-200 hover:border-zinc-300 bg-white'
                        }`}
                      >
                        Cracked / Damaged (-60%)
                      </button>
                    </div>

                    <div className="rounded-lg bg-green-50/50 border border-green-200/60 p-3 flex justify-between items-center">
                      <div className="text-xs">
                        <span className="text-green-700 font-extrabold flex items-center gap-1">
                          Estimated Trade-in Credit:
                        </span>
                        <p className="text-[10px] text-green-600 font-medium">Rebate subtitled directly in basket</p>
                      </div>
                      <span className="text-lg font-black text-green-700">-${tradeInValue}</span>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-zinc-500 italic">
                    Trade in your old smartphone, tablet, or smartwatch and get up to $800 in instant billing credits subtractable from the primary total.
                  </p>
                )}
              </div>
            )}

            {/* ENTERPRISE-SPECIFIC REQUIREMENT HIGHLIGHTS */}
            {product.category === 'enterprise' && (
              <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-1.5 uppercase font-bold text-xs tracking-wider text-zinc-900">
                  <ShieldCheck className="h-4 w-4 text-indigo-700" />
                  Enterprise Compliance & Cybersecurity Check
                </div>
                <div className="space-y-2 text-xs text-zinc-600">
                  <p>
                    <strong>Deployment Focus:</strong> {product.enterpriseSpecs?.useCase}
                  </p>
                  <p className="font-semibold text-zinc-900">Supported Hardware Cryptographic Shields:</p>
                  <ul className="grid grid-cols-2 gap-2 list-none p-0 mt-1">
                    {product.enterpriseSpecs?.certifications.map((c) => (
                      <li key={c} className="flex items-center gap-1.5 text-[11px] bg-zinc-100 p-1.5 rounded-md text-zinc-800 font-medium">
                        <span className="h-1.5 w-1.5 bg-indigo-600 rounded-full"></span>
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  id="b2b-whitepaper-download-button"
                  onClick={() => {
                    setToastMessage(`Downloading Security Guide: "${product.enterpriseSpecs?.whitepaperUrl || 'Knox Security pdf'}"`);
                    onTriggerEvent('B2B', 'Download Whitepaper', product.name);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white p-3 text-xs font-bold transition shadow-sm"
                >
                  <Download className="h-4 w-4 text-blue-400" />
                  Download Knox Security Guide.pdf
                </button>
              </div>
            )}

            {/* PRE-PACKAGED SMART BUNDLES & ECOSYSTEM UPSELL */}
            {associatedBundle && activePersonaId !== 'enterprise_buyer' && (
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="inline-flex rounded bg-blue-600 px-2.5 py-0.5 text-[9px] font-black text-white uppercase tracking-wider">
                      Ecosystem Bundle Discount
                    </span>
                    <h4 className="text-sm font-extrabold text-slate-900 mt-2">
                      {associatedBundle.name}
                    </h4>
                  </div>
                  <span className="text-xs bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full font-extrabold">
                    -{associatedBundle.discountPercentage}% OFF
                  </span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {associatedBundle.description}. Check out together to unlock dynamic multi-purchase incentives!
                </p>
                <div className="flex justify-between items-center bg-white rounded-xl p-3 border border-slate-100 mb-2">
                  <div className="text-xs text-slate-500">
                    <span className="line-through block">Original: ${associatedBundle.originalPrice}</span>
                    <span className="text-slate-950 font-bold block">Spec bundle:</span>
                  </div>
                  <span className="text-xl font-black text-blue-600">${associatedBundle.bundlePrice}</span>
                </div>
                <button
                  id="buy-bundle-upsell-button"
                  onClick={() => {
                    // Trigger custom mock handler for full bundle add
                    const mainProduct = PRODUCTS.find((p) => p.id === product.id)!;
                    onAddToCart({
                      product: mainProduct,
                      selectedColor: selectedColor || mainProduct.colors[0].name,
                      selectedStorage: selectedStorage || undefined,
                      selectedCarrier: selectedCarrier || undefined,
                      tradeInDevice: hasTradeIn && tradeInModel ? { model: tradeInModel, condition: tradeInCondition, value: tradeInValue } : undefined,
                      quantity: 1
                    });
                    // Simulated addition of secondary bundled asset using local toast message
                    if (product.id === 's26-ultra') {
                      setToastMessage('Added Galaxy S26 Ultra Bundle with Watch7 + Buds3 Pro to your cart!');
                    } else if (product.id === 'neo-qled-8k') {
                      setToastMessage('Added Neo QLED 8K TV and Q-Series Soundbar system bundle!');
                    }
                    onTriggerEvent('E-commerce', 'Add Bundle To Cart', associatedBundle.name);
                  }}
                  className="w-full bg-slate-900 hover:bg-slate-850 text-white rounded-xl p-3 text-xs font-bold tracking-wide shadow-xs transition"
                >
                  Buy Bundled System & Save ${(associatedBundle.originalPrice - associatedBundle.bundlePrice).toFixed(2)}
                </button>
              </div>
            )}

            {/* DYNAMIC REAL-TIME PRICE SUB-TOTALING & DUAL-CTA */}
            <div className="border-t border-zinc-200 pt-6">
              <div className="flex justify-between items-baseline mb-4">
                <div>
                  <span className="text-xs font-bold text-zinc-400 uppercase block">Subtotal</span>
                  {hasTradeIn && (
                    <span className="text-xs text-zinc-400 line-through">
                      ${totalPriceBeforeTradeIn.toFixed(2)}
                    </span>
                  )}
                </div>
                <div className="text-right">
                  <span className="text-3xl font-black text-zinc-900 block">
                    ${finalPrice.toFixed(2)}
                  </span>
                  <p className="text-xs text-zinc-500 mt-1 font-bold">
                    Or <span className="text-indigo-600 font-extrabold">${monthlyFinancePrice}/mo</span> for 36 mos 0% APR
                  </p>
                </div>
              </div>

              {/* Dual-CTA Pathing */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.category === 'enterprise' ? (
                  <button
                    id="primary-b2b-cta-button"
                    onClick={onOpenEnterpriseContact}
                    className="w-full bg-zinc-900 hover:bg-black text-white rounded-xl p-4 text-sm font-black text-center shadow-lg hover:shadow-xl transition transition-transform hover:-translate-y-0.5"
                  >
                    Contact Enterprise Sales &rarr;
                  </button>
                ) : (
                  <button
                    id="primary-buy-now-cta"
                    onClick={handleAddToBasket}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl p-4 text-sm font-black text-center shadow-lg hover:shadow-xl transition transition-transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="h-4.5 w-4.5" />
                    Buy / Pre-Order Now
                  </button>
                )}

                <button
                  id="secondary-explore-cta"
                  onClick={scrollToSpecs}
                  className="w-full bg-white hover:bg-zinc-100 text-zinc-800 rounded-xl p-4 text-sm font-bold border border-zinc-300 hover:border-zinc-400 text-center transition"
                >
                  Explore Full Technical Specs
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* DYNAMIC SIDE-BY-SIDE SPECIFICATIONS COMPARISON (Crucial for Spec Hunters) */}
      <div ref={specsRef} className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 border-t border-zinc-200 mt-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-mono font-black tracking-widest bg-zinc-100 text-zinc-500 rounded px-2.5 py-1.5 uppercase">
            Technical Parameter Audit
          </span>
          <h2 className="text-2xl font-black text-zinc-900 mt-4 tracking-tight">
            Side-by-Side Spec Matrix & Performance Matrix
          </h2>
          <p className="text-xs text-zinc-500 mt-2">
            Formulated specifically to aid hardware comparison. Select alternative parameters to review side-by-side processing power.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm overflow-hidden max-w-4xl mx-auto">
          <div className="grid grid-cols-3 bg-zinc-900 text-white p-4 text-xs font-extrabold uppercase font-sans tracking-wider">
            <div>Spec Dimensions</div>
            <div>{product.name} (This device)</div>
            <div className="flex items-center gap-1.5">
              <span>Compare to:</span>
              <select
                id="spec-compare-selector"
                value={compareWithDevice}
                onChange={(e) => setCompareWithDevice(e.target.value)}
                className="bg-zinc-800 text-zinc-100 font-semibold border-none rounded p-1 text-[11px] focus:ring-1 focus:ring-blue-500 cursor-pointer"
              >
                <option value="competitor-iph">Competing Fruit Flagship Pro</option>
              </select>
            </div>
          </div>

          <div className="divide-y divide-zinc-100 text-xs text-zinc-700">
            {product.specs.map((spec) => {
              const matchedKey = spec.label.toLowerCase();
              const competitorValue = compareData[compareWithDevice]?.[matchedKey] || 'N/A - Standard Device Base';

              return (
                <div key={spec.label} className="grid grid-cols-3 p-4 items-center">
                  <div className="font-extrabold text-zinc-400 uppercase tracking-widest text-[10px]">
                    {spec.label}
                  </div>
                  <div className="font-bold text-zinc-900 pr-4">{spec.value}</div>
                  <div className="text-zinc-500">{competitorValue}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* PERSISTENT STICKY BUY/CONFIG BAR */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-zinc-200 shadow-[0_-8px_30px_rgb(0,0,0,0.06)] py-3 px-4 md:px-8 flex items-center justify-between">
        <div className="mx-auto max-w-7xl w-full flex items-center justify-between gap-4">
          <div className="hidden sm:flex items-center gap-3">
            <div
              className="h-8 w-8 rounded-full border border-zinc-300"
              style={{ backgroundColor: colorSpec?.hex || '#1a1a1a' }}
            ></div>
            <div>
              <span className="text-sm font-black text-zinc-900 block leading-tight">{product.name}</span>
              <span className="text-xs text-zinc-400 capitalize">{selectedColor} {selectedStorage ? `• ${selectedStorage}` : ''}</span>
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
            <div className="text-left sm:text-right">
              <span className="text-lg font-black text-zinc-900 block leading-none">
                ${finalPrice.toFixed(2)}
              </span>
              <span className="text-[10px] text-zinc-400 font-bold leading-none block mt-0.5">
                Financing: ${monthlyFinancePrice}/mo
              </span>
            </div>

            {product.category === 'enterprise' ? (
              <button
                id="sticky-b2b-sales-cta"
                onClick={onOpenEnterpriseContact}
                className="bg-zinc-900 hover:bg-black text-white px-6 py-3 rounded-xl text-xs font-black tracking-wide shadow transition"
              >
                Contact Sales
              </button>
            ) : (
              <button
                id="sticky-pdp-buy-now-cta"
                onClick={handleAddToBasket}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl text-xs font-black tracking-wide shadow-md transition"
              >
                Buy Now
              </button>
            )}
          </div>
        </div>
      </div>

    </div>
  );
}
