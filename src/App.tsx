import React, { useState, useEffect } from 'react';
import { Sparkles, Trophy, ShoppingBag, ShieldCheck, Heart, User, CheckCircle2, ChevronRight, X, PhoneCall, Terminal } from 'lucide-react';
import { Product, CartItem, Persona, AbTest } from './types';
import { PRODUCTS, PERSONAS } from './data/products';
import Navigation from './components/Navigation';
import PersonaSelector from './components/PersonaSelector';
import ProductPage from './components/ProductPage';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import CroDashboard from './components/CroDashboard';

export default function App() {
  // 1. Core Profile / Persona Mapping State
  const [activePersonaId, setActivePersonaId] = useState<'spec_hunter' | 'ecosystem_builder' | 'enterprise_buyer'>('spec_hunter');
  const [selectedProductId, setSelectedProductId] = useState<string>('s26-ultra');

  // 2. Interactive Cart & Modals State
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isB2bOpen, setIsB2bOpen] = useState(false);
  const [purchaseOutcome, setPurchaseOutcome] = useState<{ success: boolean; accountCreated: boolean } | null>(null);

  // 3. Conversion Overlays & Analytics Logging State
  const [showHeatmaps, setShowHeatmaps] = useState(false);
  const [eventLogs, setEventLogs] = useState<{ timestamp: string; category: string; action: string; label: string }[]>([]);
  const [simulatedScore, setSimulatedScore] = useState(0);

  // 4. B2B Leads form state
  const [b2bName, setB2bName] = useState('');
  const [b2bCompany, setB2bCompany] = useState('');
  const [b2bScale, setB2bScale] = useState('100-499');
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  // 5. Active A/B Test Definitions (Phase 5 of Prompt)
  const [abTests, setAbTests] = useState<AbTest[]>([
    {
      id: 'headline_test',
      name: 'ATF Header Value Proposition Testing',
      description: 'Evaluating if immediate monetary reassurance converts faster than Samsung branding slogans.',
      activeVariantId: 'variant_b',
      variants: [
        { id: 'variant_a', label: 'A (Brand Focus: "Epic, Just Like That.")', conversionEffect: 1.0 },
        { id: 'variant_b', label: 'B (Savings Focus: "Pre-Order S26 Ultra & Save up to $800")', conversionEffect: 1.25 }
      ]
    },
    {
      id: 'cta_test',
      name: 'Dynamic CTA Button Wording',
      description: 'Comparing generic action triggers against contextual micro-copy values.',
      activeVariantId: 'variant_b',
      variants: [
        { id: 'variant_a', label: 'A (Generic: "Buy / Pre-Order Now")', conversionEffect: 1.0 },
        { id: 'variant_b', label: 'B (Premium Value: "Claim Pre-Order Credits")', conversionEffect: 1.15 }
      ]
    }
  ]);

  // Initial event logger helper
  const logEvent = (category: string, action: string, label: string) => {
    const now = new Date().toLocaleTimeString();
    setEventLogs((prev) => [{ timestamp: now, category, action, label }, ...prev].slice(0, 50));
    setSimulatedScore((prev) => prev + 1);
  };

  // Pre-seed landing log
  useEffect(() => {
    logEvent('System', 'A/B Test Engine Booted', 'Successfully localized 2 active variations');
    logEvent('Fulfillment', 'Personalization Check', 'Detected Spec Hunter target audience routing');
  }, []);

  // Update product selection when persona shifts to showcase adaptive catalog
  const handleSelectPersona = (id: 'spec_hunter' | 'ecosystem_builder' | 'enterprise_buyer') => {
    setActivePersonaId(id);
    logEvent('Personalization', 'Audience Segment Shifted', `Selected target profile: [${id.toUpperCase()}]`);

    // Dynamic product recommendation mapping based on category intent
    if (id === 'enterprise_buyer') {
      setSelectedProductId('knox-suite');
    } else if (id === 'ecosystem_builder') {
      setSelectedProductId('s26-ultra'); // Will show bundlers
    } else {
      setSelectedProductId('s26-ultra'); // Spec focus
    }
  };

  // Handle adding product config to basket
  const handleAddToCart = (item: CartItem) => {
    setCartItems((prev) => [...prev, item]);
    setIsCartOpen(true);
    logEvent('E-commerce', 'Item Added', `${item.product.name} (Color: ${item.selectedColor})`);
  };

  // Handle accessory addition inside cart drawers
  const handleAddAccessory = (accProduct: Product) => {
    const item: CartItem = {
      product: accProduct,
      selectedColor: accProduct.colors[0].name,
      quantity: 1,
    };
    setCartItems((prev) => [...prev, item]);
    logEvent('Upsell', 'Accessory Attached', accProduct.name);
  };

  // Toggle variant definitions for A/B matrix
  const handleToggleTestVariant = (testId: string, variantId: string) => {
    setAbTests((tests) =>
      tests.map((t) => (t.id === testId ? { ...t, activeVariantId: variantId } : t))
    );
    const matchedTest = abTests.find((t) => t.id === testId);
    const matchedVar = matchedTest?.variants.find((v) => v.id === variantId);
    logEvent('A/B Test', 'Variant Adjusted', `${testId} set to [${matchedVar?.label || variantId}]`);
  };

  // Get combined conversion multiplier based on Persona + A/B variations
  const getOverallConversionMultiplier = () => {
    const personaObj = PERSONAS.find((p) => p.id === activePersonaId);
    const baseMult = personaObj?.conversionMultiplier || 1.0;

    let testMult = 1.0;
    abTests.forEach((t) => {
      const activeVariant = t.variants.find((v) => v.id === t.activeVariantId);
      if (activeVariant) {
        testMult *= activeVariant.conversionEffect;
      }
    });

    return Number((baseMult * testMult).toFixed(2));
  };

  const cumulativeConversionMultiplier = getOverallConversionMultiplier();

  // Find active selected product details
  const currentProduct = PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];

  // Overwrite specific product properties to match active A/B test variations visually!
  const adaptedProduct = { ...currentProduct };
  if (currentProduct.id === 's26-ultra') {
    const headlineVariant = abTests.find((t) => t.id === 'headline_test')?.activeVariantId;
    if (headlineVariant === 'variant_b') {
      adaptedProduct.tagline = 'Pre-order now and save up to $800 instantly with certified Trade-In modules.';
    }
  }

  // Handle order finalized success screen (Frictionless checkout result)
  const handleCompletePurchase = (accountCreated: boolean) => {
    setPurchaseOutcome({ success: true, accountCreated });
    setIsCheckoutOpen(false);
    setCartItems([]); // flush cart
    logEvent('Conversion', 'eCommerce Conversion Solidified!', `Account opt-in: ${accountCreated.toString()}`);
  };

  // Handle B2B Sales form submission
  const handleB2bSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLeadSubmitted(true);
    logEvent('B2B', 'Lead Form Conversion Complete', `Company: ${b2bCompany} (Scale: ${b2bScale})`);
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col font-sans select-none relative">
      
      {/* 1. MAIN PERFORMANCE & PERSONALIZATION SANDBOX PANEL */}
      <PersonaSelector
        activePersonaId={activePersonaId}
        onSelectPersona={handleSelectPersona}
        conversionMultiplier={cumulativeConversionMultiplier}
      />

      {/* 2. HEADER NAVIGATION (With Mega Menus & Persona actions) */}
      <Navigation
        onSelectProduct={(id) => {
          setSelectedProductId(id);
          logEvent('Navigation', 'Product Clicked', id);
        }}
        cartCount={cartItems.reduce((acc, c) => acc + c.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenEnterpriseContact={() => {
          setIsB2bOpen(true);
          logEvent('UX', 'Modal Trigger', 'Enterprise B2B Drawer');
        }}
        activePersona={activePersonaId}
      />

      {/* HEATMAP VISUAL OVERLAYS (Phase 5 CRO simulation) */}
      {showHeatmaps && (
        <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden pb-24">
          <div className="relative mx-auto max-w-7xl h-full w-full">
            {/* Hotspot 1: Over the main title */}
            <div className="absolute top-[280px] left-[52%] w-56 h-12 bg-red-500/25 blur-md rounded-full flex items-center justify-center text-[10px] font-black text-red-100 uppercase tracking-widest font-mono">
              ★ 82% CTR (Focus)
            </div>
            {/* Hotspot 2: Over the Buy now primary CTA button */}
            <div className="absolute top-[820px] left-[54%] md:top-[850px] lg:top-[680px] lg:left-[71%] w-48 h-14 bg-red-600/35 blur-sm rounded-full flex items-center justify-center text-[10px] font-black text-rose-100 uppercase tracking-widest font-mono border-2 border-red-500">
              ⚡ 95% High Density
            </div>
            {/* Hotspot 3: Over the Trade-In evaluators block */}
            <div className="absolute top-[1020px] left-[50%] md:top-[1050px] lg:top-[510px] lg:left-[71%] w-56 h-16 bg-yellow-500/25 blur-lg rounded-full flex items-center justify-center text-[10px] font-bold text-amber-200">
              ● 54% Action Rate
            </div>
            {/* Hotspot 4: Over the Sticky bar buy now button (fixed) */}
            <div className="fixed bottom-3 right-4 lg:right-32 w-32 h-10 bg-red-600/30 blur-sm rounded-lg z-50 flex items-center justify-center text-[9px] font-black text-white">
              ▲ 89% Scroll Retention
            </div>
          </div>
        </div>
      )}

      {/* 3. PRIMARY CONTENT VIEWPORT AREA */}
      <main className="flex-grow">
        
        {/* Simulating Purchase finalized screen */}
        {purchaseOutcome?.success ? (
          <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-zinc-200 bg-white p-8 text-center shadow-xl space-y-6 animate-in zoom-in-95 duration-200">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-600">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <div className="space-y-2">
                <span className="text-xs font-mono font-black tracking-widest text-emerald-600 uppercase">
                  TRANSACTION INVOICED SECURELY
                </span>
                <h2 className="text-3xl font-black text-zinc-900 tracking-tight">
                  Pre-Order Submitted Successfully!
                </h2>
                <p className="text-sm text-zinc-500 max-w-md mx-auto">
                  Thank you for completing your transaction. Your Galaxy S26 Ultra / ecosystem assets have been scheduled for immediate shipping.
                </p>
              </div>

              {purchaseOutcome.accountCreated && (
                <div className="bg-sky-50 border border-sky-100/60 p-4 rounded-2xl max-w-lg mx-auto text-left space-y-2">
                  <span className="inline-flex rounded-full bg-sky-200 text-sky-900 text-[10px] font-extrabold px-2.5 py-0.5">
                    REWARDS ACCOUNT INITIALIZED
                  </span>
                  <p className="text-xs text-zinc-700">
                    <strong>Welcome to Samsung Rewards!</strong> We have provisioned your temporary account using your guest check-out credentials. Check your email inbox for tracking codes & a claim option for <strong>50 Samsung credits</strong>.
                  </p>
                </div>
              )}

              {/* Trustbadges on checkout success */}
              <div className="grid grid-cols-3 gap-2 max-w-lg mx-auto text-xs text-zinc-500 pt-3 border-t border-zinc-150">
                <div className="flex flex-col items-center gap-1.5 p-2 rounded bg-zinc-550 bg-zinc-50">
                  <ShieldCheck className="h-4.5 w-4.5 text-blue-600" />
                  <span className="font-extrabold text-[10px] uppercase text-zinc-800">SHELTER CARE</span>
                </div>
                <div className="flex flex-col items-center gap-1.5 p-2 rounded bg-zinc-550 bg-zinc-50">
                  <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600" />
                  <span className="font-extrabold text-[10px] uppercase text-zinc-800">GUARANTEED ORDER</span>
                </div>
                <div className="flex flex-col items-center gap-1.5 p-2 rounded bg-zinc-550 bg-zinc-50">
                  <Terminal className="h-4.5 w-4.5 text-indigo-500" />
                  <span className="font-extrabold text-[10px] uppercase text-zinc-800">TELEMETRY SENT</span>
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setPurchaseOutcome(null);
                    setSelectedProductId('s26-ultra');
                    logEvent('Navigation', 'Reset Showcase', 'Restarted journey mapping sandbox');
                  }}
                  className="bg-zinc-900 hover:bg-black text-white px-8 py-3 rounded-lg text-xs font-black shadow transition"
                >
                  Configure Another Device &larr;
                </button>
              </div>
            </div>
          </div>
        ) : (
          <ProductPage
            product={adaptedProduct}
            activePersonaId={activePersonaId}
            onAddToCart={handleAddToCart}
            onOpenEnterpriseContact={() => {
              setIsB2bOpen(true);
              logEvent('UX', 'Modal Trigger', 'Enterprise B2B Drawer');
            }}
            onTriggerEvent={logEvent}
          />
        )}
      </main>

      {/* 4. REAL-TIME CRO DIAGNOSTICS & TELEMETRY STREAM PANEL (Phase 5 specification) */}
      <CroDashboard
        activeTests={abTests}
        onToggleTestVariant={handleToggleTestVariant}
        showHeatmaps={showHeatmaps}
        onToggleHeatmap={setShowHeatmaps}
        simulatedConversions={simulatedScore}
        onTriggerEvent={logEvent}
        eventLogs={eventLogs}
        onClearLogs={() => setEventLogs([])}
      />

      {/* 5. SHOPPING CART SIDEBAR DRAWER */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemoveItem={(idx) => {
          setCartItems((prev) => prev.filter((_, i) => i !== idx));
        }}
        onUpdateQuantity={(idx, qty) => {
          setCartItems((prev) =>
            prev.map((item, i) => (i === idx ? { ...item, quantity: qty } : item))
          );
        }}
        onOpenCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        activePersonaId={activePersonaId}
        onAddAccessory={handleAddAccessory}
        onTriggerEvent={logEvent}
      />

      {/* 6. GUEST & REGISTERED EXPRESS WALLETS CHECKOUT MODAL */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onCompletePurchase={handleCompletePurchase}
        onTriggerEvent={logEvent}
      />

      {/* 7. ENTERPRISE B2B PARTNER CONTACT SALES INPUT FORM (Phase 1 Segment 3) */}
      {isB2bOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
          <div className="fixed inset-0 bg-zinc-950/70 backdrop-blur-md" onClick={() => setIsB2bOpen(false)}></div>
          <div className="flex min-h-screen items-center justify-center p-4">
            <div className="relative w-full max-w-lg rounded-2xl bg-white shadow-2xl p-6 sm:p-8 space-y-6 animate-in zoom-in-95 duration-205">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-mono font-black text-indigo-600 block uppercase tracking-widest">
                    Samsung Knox Partner Portal
                  </span>
                  <h4 className="text-lg font-black text-zinc-900 mt-1">
                    Request Corporate Volume Pricing
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setIsB2bOpen(false)}
                  className="rounded-full p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {leadSubmitted ? (
                <div className="text-center py-6 space-y-4">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h5 className="font-extrabold text-zinc-900">Enterprise RFP Lead Registered!</h5>
                  <p className="text-xs text-zinc-500">
                    Your request has been routed to our regional lead engineering teams. Securing dynamic sandbox containers in 3 clicks.
                  </p>
                  <button
                    onClick={() => {
                      setLeadSubmitted(false);
                      setIsB2bOpen(false);
                    }}
                    className="w-full bg-zinc-900 text-white rounded-xl py-3 text-xs font-bold hover:bg-black transition-colors"
                  >
                    Return to Sandbox &rarr;
                  </button>
                </div>
              ) : (
                <form onSubmit={handleB2bSubmit} className="space-y-4">
                  <p className="text-xs text-zinc-500">
                    Complete this brief specification profile to download volume cybersecurity frameworks & open encrypted Knox container credentials:
                  </p>
                  
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">
                      Full Engineering Name
                    </label>
                    <input
                      type="text"
                      required
                      value={b2bName}
                      onChange={(e) => setB2bName(e.target.value)}
                      placeholder="Sarah Jenkins"
                      className="w-full text-xs font-bold border rounded-xl p-3 bg-zinc-50 focus:outline-none focus:border-zinc-800"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">
                      Organization / Company
                    </label>
                    <input
                      type="text"
                      required
                      value={b2bCompany}
                      onChange={(e) => setB2bCompany(e.target.value)}
                      placeholder="Apex Corp Technologies Ltd"
                      className="w-full text-xs font-bold border rounded-xl p-3 bg-zinc-50 focus:outline-none focus:border-zinc-800"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">
                      Target Fleet Scale (Seats)
                    </label>
                    <select
                      value={b2bScale}
                      onChange={(e) => setB2bScale(e.target.value)}
                      className="w-full text-xs font-semibold rounded-xl border border-zinc-200 p-3 bg-zinc-50 focus:border-zinc-800"
                    >
                      <option value="10-99">10 - 99 devices (Small Enterprise)</option>
                      <option value="100-499">100 - 499 devices (Medium Core Scale)</option>
                      <option value="500+">500+ secure Knox containers (Enterprise Core)</option>
                    </select>
                  </div>

                  <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-3 flex gap-2 text-[10px] text-blue-800 leading-snug">
                    <ShieldCheck className="h-5 w-5 text-blue-500 flex-shrink-0" />
                    Our system triggers EAL5+ compliance validation tokens automatically upon receipt of this RFP configuration form.
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-zinc-900 hover:bg-black text-white rounded-xl p-3.5 text-xs font-black tracking-wide shadow-md transition"
                  >
                    Submit Corporate RFP & Request Quote
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
