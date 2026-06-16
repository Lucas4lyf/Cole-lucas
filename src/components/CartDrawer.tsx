import React from 'react';
import { X, Trash2, Smartphone, Gift, ShieldAlert, CreditCard, Sparkles, CheckCircle2 } from 'lucide-react';
import { CartItem, Product } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onRemoveItem: (index: number) => void;
  onUpdateQuantity: (index: number, qty: number) => void;
  onOpenCheckout: () => void;
  activePersonaId: string;
  onAddAccessory: (accProduct: Product) => void;
  onTriggerEvent: (category: string, action: string, label: string) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onRemoveItem,
  onUpdateQuantity,
  onOpenCheckout,
  activePersonaId,
  onAddAccessory,
  onTriggerEvent,
}: CartDrawerProps) {
  if (!isOpen) return null;

  // Calculators
  const subtotal = cartItems.reduce((acc, item) => {
    const sSurcharge = item.product.storageOptions?.find((s) => s.size === item.selectedStorage)?.priceSurcharge || 0;
    const cDiscount = item.product.carriers?.find((c) => c.name === item.selectedCarrier)?.discount || 0;
    return acc + (item.product.basePrice + sSurcharge - cDiscount) * item.quantity;
  }, 0);

  const tradeInRebates = cartItems.reduce((acc, item) => {
    return acc + (item.tradeInDevice?.value || 0) * item.quantity;
  }, 0);

  const finalCartTotal = Math.max(0, subtotal - tradeInRebates);
  const bnplPerMonth = (finalCartTotal / 36).toFixed(2);

  // Accessories Up-sell configurations based on active item categories
  const suggestedAccessories: Product[] = [
    {
      id: 'super-fast-charger',
      name: 'Super Fast Charging Wall Charger (45W)',
      tagline: 'Power up S26 Ultra to 60% in 15 minutes.',
      rating: 4.8,
      reviewCount: 1200,
      basePrice: 19.99, // Originally $39.99
      category: 'mobile',
      colors: [{ name: 'Matte Black', hex: '#000000', desc: 'Sleek dark brick' }],
      specs: [{ label: 'Speed', value: '45W Ultra Supercharging compatibility' }],
      image: '#000'
    },
    {
      id: 'samsung-care-protection',
      name: 'Samsung Care+ Protection Suite (1-Year)',
      tagline: 'Unlimited drops, cracked screen rebuilds, and theft recovery shield.',
      rating: 4.9,
      reviewCount: 450,
      basePrice: 99.99, // Specially targeted
      category: 'mobile',
      colors: [{ name: 'Care+ Shield', hex: '#3B82F6', desc: 'Secure protective coverage' }],
      specs: [{ label: 'Coverage', value: 'Instant screen swaps' }],
      image: '#3B82F6'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
      {/* Background backing shadow */}
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity" onClick={onClose}></div>

      <div className="absolute inset-y-0 right-0 flex max-w-full pl-10">
        <div className="w-screen max-w-md transform bg-white shadow-xl transition-all flex flex-col h-full">
          
          {/* Header */}
          <div className="border-b border-slate-100 px-4 py-5 sm:px-6">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 flex items-center gap-1.5 font-sans" id="slide-over-title">
                <Sparkles className="h-4 w-4 text-blue-600" />
                Shopping Cart ({cartItems.length} items)
              </h3>
              <button
                type="button"
                id="close-cart-drawer"
                className="rounded-full p-1.5 text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition-colors"
                onClick={onClose}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Cart Contents */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            {cartItems.length === 0 ? (
              <div className="text-center py-12">
                <Gift className="mx-auto h-12 w-12 text-slate-300 mb-4 stroke-1" />
                <h4 className="text-xs uppercase tracking-wider font-extrabold text-slate-800">Your Cart is Empty</h4>
                <p className="text-xs text-slate-500 mt-2.5 max-w-xs mx-auto leading-relaxed">
                  Pre-order or configure Galaxy accessories to start calculating trade-in credits.
                </p>
                <button
                  onClick={onClose}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-900 text-white px-5 py-2.5 text-xs font-bold hover:bg-slate-800 transition-colors shadow-xs"
                >
                  Continue Browsing
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item, idx) => {
                  const storageSurcharge = item.product.storageOptions?.find((s) => s.size === item.selectedStorage)?.priceSurcharge || 0;
                  const carrierDiscount = item.product.carriers?.find((c) => c.name === item.selectedCarrier)?.discount || 0;
                  const itemUnitPrice = item.product.basePrice + storageSurcharge - carrierDiscount;
                  const itemTotal = itemUnitPrice * item.quantity;

                  return (
                    <div
                      key={idx}
                      id={`cart-item-${idx}`}
                      className="rounded-xl border border-slate-100 bg-slate-50/50 p-4 relative flex gap-4 transition hover:border-slate-200"
                    >
                      {/* Product Visual Indicator */}
                      <div
                        className="h-16 w-16 rounded-lg flex-shrink-0 flex items-center justify-center p-2 text-white text-[11px] font-bold uppercase tracking-wider shadow-xs"
                        style={{ backgroundColor: item.product.colors.find((c) => c.name === item.selectedColor)?.hex || '#3C4043' }}
                      >
                        {item.product.id === 's26-ultra' ? 'S26' : 'TV'}
                      </div>

                      {/* Info block */}
                      <div className="flex-1 space-y-1">
                        <h5 className="text-xs font-extrabold text-slate-900 leading-tight">
                          {item.product.name}
                        </h5>
                        <div className="text-[10px] text-slate-500 space-y-0.5">
                          <p>Color: <strong className="text-slate-800">{item.selectedColor}</strong></p>
                          {item.selectedStorage && (
                            <p>Storage: <strong className="text-slate-800">{item.selectedStorage}</strong></p>
                          )}
                          {item.selectedCarrier && (
                            <p>Carrier: <strong className="text-blue-600">{item.selectedCarrier} Activation</strong></p>
                          )}
                        </div>

                        {/* Trade-in rebate highlight */}
                        {item.tradeInDevice && (
                          <div className="mt-2 inline-flex items-center gap-1 bg-emerald-50/80 text-emerald-700 text-[10px] font-bold px-2 py-1 rounded border border-emerald-100">
                            <Smartphone className="h-3 w-3" />
                            Trade-in {item.tradeInDevice.model.toUpperCase()}: -${item.tradeInDevice.value} Credit
                          </div>
                        )}

                        <div className="flex justify-between items-center mt-3 pt-2 border-t border-slate-100">
                          {/* Quantity selector */}
                          <div className="flex items-center border border-slate-200 rounded-lg bg-white overflow-hidden">
                            <button
                              onClick={() => {
                                if (item.quantity > 1) onUpdateQuantity(idx, item.quantity - 1);
                              }}
                              className="px-2 py-0.5 text-xs font-bold text-slate-500 hover:bg-slate-50"
                            >
                              -
                            </button>
                            <span className="px-2 py-0.5 text-xs font-bold text-slate-800">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity(idx, item.quantity + 1)}
                              className="px-2 py-0.5 text-xs font-bold text-slate-500 hover:bg-slate-50"
                            >
                              +
                            </button>
                          </div>

                          <span className="text-xs font-extrabold text-slate-900">
                            ${itemTotal.toFixed(2)}
                          </span>
                        </div>
                      </div>

                      {/* Trash action button */}
                      <button
                        onClick={() => {
                          onRemoveItem(idx);
                          onTriggerEvent('E-commerce', 'Remove From Cart', item.product.name);
                        }}
                        className="absolute top-2 right-2 rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-red-600 transition"
                        title="Remove product"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {/* SMART UP-SELLING & ACCESSORIES CAROUSEL */}
            {cartItems.length > 0 && (
              <div className="border-t border-slate-100 pt-6">
                <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                  <Sparkles className="h-3.5 w-3.5 text-blue-600" />
                  Recommended Ecosystem Add-ons
                </div>
                <div className="space-y-3">
                  {suggestedAccessories.map((acc) => {
                    const alreadyInCart = cartItems.some((item) => item.product.id === acc.id);
                    return (
                      <div
                        key={acc.id}
                        id={`accessory-${acc.id}`}
                        className={`rounded-xl border p-3.5 flex gap-3.5 items-center justify-between transition-all bg-white ${
                          alreadyInCart ? 'border-slate-100 bg-slate-50/50' : 'border-slate-100 hover:border-blue-400 shadow-xs'
                        }`}
                      >
                        <div
                          className="h-10 w-10 rounded-md bg-slate-100 flex-shrink-0 flex items-center justify-center text-white"
                          style={{ backgroundColor: acc.image }}
                        >
                          <Gift className="h-5 w-5 opacity-70 text-slate-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h6 className="text-[11px] font-extrabold text-slate-900 leading-snug truncate">
                            {acc.name}
                          </h6>
                          <p className="text-[9px] text-slate-400 line-clamp-1 leading-tight mt-0.5">
                            {acc.tagline}
                          </p>
                          <span className="text-xs font-bold text-blue-600 block mt-0.5">
                            Promo: ${acc.basePrice.toFixed(2)}
                          </span>
                        </div>
                        {alreadyInCart ? (
                          <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                            Added
                          </span>
                        ) : (
                          <button
                            id={`add-addon-button-${acc.id}`}
                            onClick={() => {
                              onAddAccessory(acc);
                              onTriggerEvent('E-commerce', 'Add Accessory', acc.name);
                            }}
                            className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-3.5 py-1.5 text-[10px] font-bold transition shadow-xs"
                          >
                            + Add
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Checkout pricing sum totals and finance calculators */}
          {cartItems.length > 0 && (
            <div className="border-t border-slate-100 bg-slate-50 px-4 py-6 sm:px-6 space-y-4">
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-500 font-medium">
                  <span>Cart Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {tradeInRebates > 0 && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>Trade-In Value Subtracted</span>
                    <span>-${tradeInRebates.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-500 font-medium">
                  <span>Shipping & Fulfillment</span>
                  <span className="font-bold text-emerald-605 text-emerald-600 uppercase text-[10px] tracking-wider">FREE Express</span>
                </div>
                <div className="flex justify-between text-slate-500 font-medium">
                  <span>Regulatory Fees</span>
                  <span>Included</span>
                </div>
                <div className="border-t border-slate-100 pt-3 flex justify-between text-sm font-extrabold text-slate-905 text-slate-900">
                  <span className="font-sans">Total Out-Of-Pocket Cost:</span>
                  <span>${finalCartTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Dynamic Financing (BNPL) Prompt */}
              <div className="rounded-xl border border-blue-100 bg-blue-50/40 p-3 flex gap-2.5 items-center text-[10px] text-blue-900 font-semibold leading-relaxed">
                <CreditCard className="h-5 w-5 text-blue-600 flex-shrink-0" />
                <div>
                  Select <strong>Samsung Financing</strong> during checkout & pay only{' '}
                  <span className="bg-blue-100/60 text-blue-950 border border-blue-200 px-1 py-0.5 rounded font-bold">
                    ${bnplPerMonth}/mo for 36 mos
                  </span>{' '}
                  at 0% APR.
                </div>
              </div>

              {/* Primary Entry checkout buttons */}
              <button
                type="button"
                id="cart-primary-checkout-button"
                onClick={() => {
                  onOpenCheckout();
                  onTriggerEvent('E-commerce', 'Enter Checkout', `${cartItems.length} items`);
                }}
                className="w-full flex items-center justify-center rounded-full bg-blue-600 hover:bg-blue-700 p-4 text-xs uppercase tracking-wider font-extrabold text-white shadow-md transition"
              >
                Proceed to Checkout
              </button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={onClose}
                  className="font-bold text-[10px] uppercase tracking-wider text-slate-450 text-slate-400 hover:text-slate-650 transition"
                >
                  &larr; Or Continue Shopping
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
