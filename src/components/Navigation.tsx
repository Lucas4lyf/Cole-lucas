import React, { useState } from 'react';
import { ShoppingBag, ChevronDown, Monitor, Shield, Smartphone, Tv, HardHat, PhoneCall } from 'lucide-react';
import { Product } from '../types';

interface NavigationProps {
  onSelectProduct: (productId: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenEnterpriseContact: () => void;
  activePersona: string;
}

export default function Navigation({
  onSelectProduct,
  cartCount,
  onOpenCart,
  onOpenEnterpriseContact,
  activePersona,
}: NavigationProps) {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const categories = [
    {
      id: 'mobile',
      label: 'Mobile',
      icon: Smartphone,
      highlight: {
        id: 's26-ultra',
        title: 'Galaxy S26 Ultra',
        badge: 'NEW LAUNCH',
        desc: 'Epic, Just Like That. Pre-order now and trade in for up to $800 in Samsung Credits.',
        imgBg: 'bg-zinc-800',
        textColor: 'text-zinc-100',
      },
      links: [
        { label: 'Galaxy Phones', target: 's26-ultra' },
        { label: 'Galaxy Watch7', isBundle: true },
        { label: 'Galaxy Buds3 Pro', isBundle: true },
        { label: 'Trade-in Program', target: 's26-ultra', highlightTradeIn: true },
      ],
    },
    {
      id: 'tv-audio',
      label: 'TV & Audio',
      icon: Tv,
      highlight: {
        id: 'neo-qled-8k',
        title: 'Neo QLED 8K Smart TV',
        badge: '8K EXCELLENCE',
        desc: 'NQ8 AI Gen3 upscaling. Save 15% when bundled with cinematic sound systems.',
        imgBg: 'bg-indigo-950',
        textColor: 'text-indigo-100',
      },
      links: [
        { label: 'Neo QLED 8K', target: 'neo-qled-8k' },
        { label: 'OLED TVs', target: 'neo-qled-8k' },
        { label: 'Q-Series Soundbars', target: 'neo-qled-8k' },
        { label: 'Home Cinema Bundles', target: 'neo-qled-8k' },
      ],
    },
    {
      id: 'appliances',
      label: 'Appliances',
      icon: Monitor,
      highlight: {
        id: 'bespoke-refrigerator',
        title: 'Bespoke Refrigerators',
        badge: 'BESPOKE DESIGN',
        desc: 'Design and customize color panes. Renders your kitchen with automated smart controls.',
        imgBg: 'bg-slate-700',
        textColor: 'text-slate-100',
      },
      links: [
        { label: 'Bespoke 4-Door Flex', target: 'bespoke-refrigerator' },
        { label: 'Smart Laundry', target: 'bespoke-refrigerator' },
        { label: 'Kitchen Suites', target: 'bespoke-refrigerator' },
        { label: 'SmartThings App Integration', target: 'bespoke-refrigerator' },
      ],
    },
    {
      id: 'enterprise',
      label: 'Enterprise (B2B)',
      icon: Shield,
      highlight: {
        id: 'knox-suite',
        title: 'Samsung Knox Security Suite',
        badge: 'SECURE ARCHITECTURE',
        desc: 'Military-grade dynamic client-device security management with automated deployments.',
        imgBg: 'bg-blue-900',
        textColor: 'text-blue-100',
      },
      links: [
        { label: 'Knox Security Vault', target: 'knox-suite' },
        { label: 'Digital Signage Solutions', target: 'knox-suite' },
        { label: 'Enterprise Fleet Licensing', target: 'knox-suite' },
        { label: 'Request B2B Quote', action: 'enterprise' },
      ],
    },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo and Brand */}
        <div className="flex items-center gap-8">
          <a
            href="#"
            id="brand-logo"
            onClick={(e) => {
              e.preventDefault();
              onSelectProduct('s26-ultra');
            }}
            className="font-sans text-xl font-black tracking-tight uppercase italic text-slate-900"
          >
            SAMSUNG
          </a>

          {/* Persona Hint Pill */}
          <span className="hidden items-center gap-1.5 rounded-full bg-slate-50 px-3 py-1 text-[11px] font-bold text-slate-550 uppercase tracking-tight md:flex border border-slate-100">
            <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
            Profile: {activePersona === 'spec_hunter' ? 'Spec Hunter' : activePersona === 'ecosystem_builder' ? 'Ecosystem Builder' : 'Enterprise Buyer'}
          </span>
        </div>

        {/* Dynamic Mega-Menus */}
        <nav className="hidden md:flex space-x-1">
          {categories.map((cat) => {
            const isFavorite =
              (activePersona === 'spec_hunter' && ['mobile', 'tv-audio'].includes(cat.id)) ||
              (activePersona === 'ecosystem_builder' && ['mobile', 'tv-audio', 'appliances'].includes(cat.id)) ||
              (activePersona === 'enterprise_buyer' && cat.id === 'enterprise');

            return (
              <div
                key={cat.id}
                id={`nav-menu-${cat.id}`}
                className="relative"
                onMouseEnter={() => setActiveMenu(cat.id)}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <button
                  className={`inline-flex items-center gap-1 px-4 py-5 text-xs uppercase tracking-wider font-bold transition-all ${
                    isFavorite ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <cat.icon className="h-4 w-4" />
                  {cat.label}
                  <ChevronDown className="h-3 w-3 transition-transform duration-200" />
                </button>

                {/* Dropdown Panel (Mega Menu) */}
                {activeMenu === cat.id && (
                  <div className="absolute left-1/2 top-full -translate-x-1/2 w-[600px] rounded-b-2xl border border-slate-100 bg-white p-6 shadow-xl transition-all duration-150 animate-in fade-in-50 slide-in-from-top-2">
                    <div className="grid grid-cols-2 gap-8">
                      {/* Left list */}
                      <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">
                          Featured Ranges
                        </h4>
                        <ul className="space-y-2.5">
                          {cat.links.map((link, idx) => (
                            <li key={idx}>
                              <button
                                onClick={() => {
                                  setActiveMenu(null);
                                  if (link.action === 'enterprise') {
                                    onOpenEnterpriseContact();
                                  } else if (link.target) {
                                    onSelectProduct(link.target);
                                  } else {
                                    onSelectProduct('galaxy-ecosystem-bundle');
                                  }
                                }}
                                className="group flex items-center justify-between w-full text-left font-sans text-xs font-bold text-slate-600 hover:text-slate-900 transition-colors uppercase tracking-wider"
                              >
                                <span>{link.label}</span>
                                <span className="opacity-0 group-hover:opacity-100 transition-opacity text-xs text-slate-400 font-mono">
                                  &rarr;
                                </span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Right showcase banner - Visual launch highlight cards */}
                      <div className={`rounded-xl ${cat.highlight.imgBg} p-5 flex flex-col justify-between ${cat.highlight.textColor} relative overflow-hidden`}>
                        <div>
                          <span className="text-[9px] font-black tracking-widest bg-white/20 text-white rounded-full px-2.5 py-0.5 uppercase">
                            {cat.highlight.badge}
                          </span>
                          <h5 className="font-sans text-base font-bold mt-2 leading-snug">
                            {cat.highlight.title}
                          </h5>
                          <p className="text-xs opacity-80 mt-1 line-clamp-3">
                            {cat.highlight.desc}
                          </p>
                        </div>
                        <button
                          onClick={() => {
                            setActiveMenu(null);
                            onSelectProduct(cat.highlight.id);
                          }}
                          className="mt-4 self-start bg-white text-slate-900 rounded-full px-4 py-2 text-[11px] font-bold hover:bg-slate-50 transition-all shadow-md"
                        >
                          Check Out &rarr;
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Search, Persona Special Actions, and Shopping Cart trigger */}
        <div className="flex items-center gap-3">
          {/* Quick-buy 3-Click triggers based on persona */}
          {activePersona === 'spec_hunter' && (
            <button
              onClick={() => onSelectProduct('s26-ultra')}
              className="hidden lg:inline-flex items-center gap-1.5 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 px-4 py-2 text-xs font-bold transition-all shadow-xs"
            >
              <Smartphone className="h-3.5 w-3.5" />
              Trade-in S26 &rarr;
            </button>
          )}

          {activePersona === 'ecosystem_builder' && (
            <button
              onClick={() => onSelectProduct('s26-ultra')} // goes to pre-configured bundle
              className="hidden lg:inline-flex items-center gap-1.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-xs font-bold transition-all shadow-xs"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              Smart Bundles
            </button>
          )}

          {activePersona === 'enterprise_buyer' && (
            <button
              onClick={onOpenEnterpriseContact}
              className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-xs font-bold transition-all shadow-xs"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              Contact B2B Sales
            </button>
          )}

          {/* Cart Icon and Indicator */}
          <button
            id="cart-trigger-button"
            onClick={onOpenCart}
            className="relative rounded-full p-2 text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
            aria-label="Shopping Cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white shadow-md">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
