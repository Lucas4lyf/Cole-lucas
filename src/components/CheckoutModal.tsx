import React, { useState } from 'react';
import { X, ShieldCheck, Truck, RefreshCw, CreditCard, Lock, Sparkles, Check, ChevronRight } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onCompletePurchase: (accountCreated: boolean) => void;
  onTriggerEvent: (category: string, action: string, label: string) => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  onCompletePurchase,
  onTriggerEvent,
}: CheckoutModalProps) {
  if (!isOpen) return null;

  const [paymentMethod, setPaymentMethod] = useState<'express' | 'credit' | 'finance'>('express');
  const [selectedWallet, setSelectedWallet] = useState<string>('samsung_pay');
  const [selectedFinancer, setSelectedFinancer] = useState<string>('samsung_finance');
  const [createAccountAfter, setCreateAccountAfter] = useState(true);

  // Form Fields
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [address, setAddress] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  // Math totals
  const subtotal = cartItems.reduce((acc, item) => {
    const sSurcharge = item.product.storageOptions?.find((s) => s.size === item.selectedStorage)?.priceSurcharge || 0;
    const cDiscount = item.product.carriers?.find((c) => c.name === item.selectedCarrier)?.discount || 0;
    return acc + (item.product.basePrice + sSurcharge - cDiscount) * item.quantity;
  }, 0);

  const tradeInRebates = cartItems.reduce((acc, item) => {
    return acc + (item.tradeInDevice?.value || 0) * item.quantity;
  }, 0);

  const total = Math.max(0, subtotal - tradeInRebates);
  const monthlyFinancePrice = (total / 36).toFixed(2);

  const handlePurchase = (e: React.FormEvent) => {
    e.preventDefault();
    onCompletePurchase(createAccountAfter);
    onTriggerEvent('E-commerce', 'Order Submitted', `Method: ${paymentMethod}`);
  };

  const handleExpressWalletPay = (wallet: string) => {
    setSelectedWallet(wallet);
    onTriggerEvent('E-commerce', 'Express Wallet Click', wallet);
    // Mimic express check out
    setTimeout(() => {
      onCompletePurchase(createAccountAfter);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true">
      {/* Overlay background */}
      <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity" onClick={onClose}></div>

      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="relative w-full max-w-4xl rounded-2xl bg-white shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 max-h-[90vh] md:max-h-none overflow-y-auto md:overflow-y-visible">
          
          {/* LEFT PANEL: Dynamic Checkout Form (7 cols) */}
          <div className="md:col-span-7 p-6 sm:p-8 space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-[10px] font-mono font-bold tracking-widest text-blue-600 block uppercase">
                  Frictionless Checkout Portal
                </span>
                <h3 className="text-lg font-extrabold text-slate-900 mt-1 font-sans">
                  Unified Guest & Partner Checkout
                </h3>
              </div>
              <button
                onClick={onClose}
                className="md:hidden rounded-full p-1.5 text-slate-400 hover:bg-slate-50 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* SEGMENT 1: Dynamic payment modes */}
            <div className="grid grid-cols-3 gap-2.5">
              <button
                onClick={() => setPaymentMethod('express')}
                className={`py-3 px-1.5 text-center text-xs font-bold rounded-xl border transition-all ${
                  paymentMethod === 'express'
                    ? 'border-slate-900 bg-slate-50 text-slate-900 font-bold'
                    : 'border-slate-200 text-slate-400 hover:border-slate-350 hover:text-slate-600'
                }`}
              >
                Express Wallets
              </button>
              <button
                onClick={() => setPaymentMethod('finance')}
                className={`py-3 px-1.5 text-center text-xs font-bold rounded-xl border transition-all ${
                  paymentMethod === 'finance'
                    ? 'border-blue-600 bg-blue-50/40 text-blue-900 font-bold'
                    : 'border-slate-200 text-slate-400 hover:border-slate-350 hover:text-slate-600'
                }`}
              >
                0% Installments
              </button>
              <button
                onClick={() => setPaymentMethod('credit')}
                className={`py-3 px-1.5 text-center text-xs font-bold rounded-xl border transition-all ${
                  paymentMethod === 'credit'
                    ? 'border-slate-900 bg-slate-50 text-slate-900 font-bold'
                    : 'border-slate-200 text-slate-400 hover:border-slate-350 hover:text-slate-600'
                }`}
              >
                Credit Card
              </button>
            </div>

            {/* PAYMENT CONTENT SWITCHES */}
            {paymentMethod === 'express' && (
              <div className="space-y-4 animate-in fade-in duration-200">
                <p className="text-xs text-slate-500 font-semibold mb-2">
                  Complete Guest Transaction in 1-Click with secure digital wallets:
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleExpressWalletPay('samsung_pay')}
                    className="h-12 rounded-xl bg-sky-50/60 border border-sky-150 hover:border-slate-400 font-sans font-bold flex items-center justify-center gap-1.5 hover:shadow-xs transition text-slate-900 text-xs"
                  >
                    <span className="text-sky-600">Samsung</span> Pay
                  </button>
                  <button
                    onClick={() => handleExpressWalletPay('google_pay')}
                    className="h-12 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-400 font-sans font-bold flex items-center justify-center gap-1 hover:shadow-xs transition text-slate-900 text-xs"
                  >
                    <span className="text-blue-650">Google</span> Pay
                  </button>
                  <button
                    onClick={() => handleExpressWalletPay('paypal')}
                    className="h-12 rounded-xl bg-sky-50/20 border border-sky-100 hover:border-slate-400 font-sans font-bold flex items-center justify-center gap-1 hover:shadow-xs transition text-blue-800 italic text-xs"
                  >
                    PayPal
                  </button>
                  <button
                    onClick={() => handleExpressWalletPay('apple_pay')}
                    className="h-12 rounded-xl bg-slate-900 hover:bg-slate-850 text-white font-sans font-bold flex items-center justify-center gap-1 shadow-xs transition text-xs"
                  >
                    Apple Pay
                  </button>
                </div>
                <div className="text-center py-2">
                  <span className="text-[9px] text-slate-400 font-mono tracking-widest uppercase block animate-pulse">
                    Securing payment gateway...
                  </span>
                </div>
              </div>
            )}

            {paymentMethod === 'finance' && (
              <div className="space-y-4 border border-blue-100 bg-blue-50/10 p-4 rounded-xl animate-in fade-in duration-200">
                <span className="text-[10px] font-bold uppercase text-blue-600 tracking-wider">
                  Select installment financing option:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedFinancer('samsung_finance')}
                    className={`p-3 text-left border rounded-xl transition ${
                      selectedFinancer === 'samsung_finance'
                        ? 'border-blue-600 bg-blue-50/30 text-blue-950 font-bold'
                        : 'border-slate-200 hover:border-slate-350 bg-white'
                    }`}
                  >
                    <div className="text-xs">Samsung Financing</div>
                    <div className="text-sm font-black text-blue-600 mt-1">${monthlyFinancePrice}/mo</div>
                    <div className="text-[9px] text-slate-400 leading-tight mt-0.5">36 Mos at 0% APR</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedFinancer('klarna')}
                    className={`p-3 text-left border rounded-xl transition ${
                      selectedFinancer === 'klarna'
                        ? 'border-pink-500 bg-pink-50/20 text-pink-950 font-bold'
                        : 'border-slate-200 hover:border-slate-250 bg-white'
                    }`}
                  >
                    <div className="text-xs">Klarna Pay</div>
                    <div className="text-sm font-black text-pink-600 mt-1">4 payments</div>
                    <div className="text-[9px] text-slate-400 leading-tight mt-0.5">Interest-free installments</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedFinancer('affirm')}
                    className={`p-3 text-left border rounded-xl transition ${
                      selectedFinancer === 'affirm'
                        ? 'border-indigo-650 border-indigo-600 bg-indigo-50/20 text-indigo-950 font-bold'
                        : 'border-slate-200 hover:border-slate-250 bg-white'
                    }`}
                  >
                    <div className="text-xs">Affirm Smart</div>
                    <div className="text-sm font-black text-indigo-600 mt-1">Flex Rates</div>
                    <div className="text-[9px] text-slate-400 leading-tight mt-0.5">Build credit options</div>
                  </button>
                </div>
              </div>
            )}

            {/* GUEST CONTACT & BILLING DETAILS */}
            <form onSubmit={handlePurchase} className="space-y-4">
              <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                Fulfillment Information (Guest checkout enabled)
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
                    Email address*
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="user@example.com"
                    className="w-full text-xs font-semibold border rounded-xl p-3 bg-slate-50 border-slate-150 focus:outline-none focus:border-slate-800 focus:bg-white transition"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
                    Recipient Full Name*
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full text-xs font-semibold border rounded-xl p-3 bg-slate-50 border-slate-150 focus:outline-none focus:border-slate-800 focus:bg-white transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
                  Shipping Delivery Address*
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="123 Samsung Ave, San Jose, CA"
                  className="w-full text-xs font-semibold border rounded-xl p-3 bg-slate-50 border-slate-150 focus:outline-none focus:border-slate-800 focus:bg-white transition"
                />
              </div>

              {/* CARD DETAILS SECTORS - ONLY SHOW IF NOT EXPRESS */}
              {paymentMethod === 'credit' && (
                <div className="border border-slate-200 rounded-xl p-4 space-y-3 bg-slate-50/50 animate-in fade-in duration-200">
                  <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Credit Card Safe Gate
                  </span>
                  <div>
                    <input
                      type="text"
                      required
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="4111 2222 3333 4444"
                      className="w-full text-xs font-semibold border rounded-xl p-3 bg-white border-slate-150 focus:outline-none focus:border-slate-850"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      required
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      placeholder="MM/YY"
                      className="text-xs font-semibold border rounded-xl p-3 bg-white border-slate-200 focus:outline-none focus:border-slate-850"
                    />
                    <input
                      type="text"
                      required
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value)}
                      placeholder="CVV"
                      className="text-xs font-semibold border rounded-xl p-3 bg-white border-slate-200 focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* GUEST ACQUISITION & OPT-IN */}
              <div className="bg-blue-50/40 border border-blue-100 p-3.5 rounded-xl flex items-start gap-2">
                <input
                  type="checkbox"
                  id="post-purchase-account"
                  checked={createAccountAfter}
                  onChange={(e) => setCreateAccountAfter(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-550"
                />
                <label htmlFor="post-purchase-account" className="text-xs text-slate-700 leading-relaxed">
                  <strong>Create instant Samsung Account</strong> upon checkout completion to claim 50 Samsung Rewards points & track immediate satellite shipping metrics.
                </label>
              </div>

              {/* PRIMARY SUBMIT FOR BILLING CARD OR STANDARD FINANCE */}
              {paymentMethod !== 'express' && (
                <button
                  type="submit"
                  id="submit-payment-button"
                  className="w-full bg-blue-600 hover:bg-blue-700 p-4 text-xs font-bold uppercase tracking-wider text-white rounded-full shadow-md transition flex items-center justify-center gap-1.5"
                >
                  <Lock className="h-4 w-4" />
                  Authorize Secure Purchase &bull; ${total.toFixed(2)}
                </button>
              )}
            </form>

            {/* TRUST & RISK-REVERSAL BADGES UNDER SUBMISSION (As specified in prompt) */}
            <div className="border-t border-slate-100 pt-5 text-center">
              <span className="text-[9px] font-bold tracking-widest text-slate-400 uppercase block mb-3">
                Risk-Reversal & Security Guarantors
              </span>
              <div className="flex justify-around items-center text-[10px] text-slate-500 font-semibold gap-2">
                <span className="flex items-center gap-1 text-slate-705 text-slate-700 font-medium">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  2-Year Warranty
                </span>
                <span className="flex items-center gap-1 text-slate-705 text-slate-700 font-medium">
                  <Truck className="h-4 w-4 text-blue-600" />
                  Free Shipping
                </span>
                <span className="flex items-center gap-1 text-slate-705 text-slate-700 font-medium">
                  <RefreshCw className="h-4 w-4 text-cyan-600" />
                  30-Day Returns
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: Order Review Sidebar (5 cols, light slate, elegant) */}
          <div className="md:col-span-5 bg-slate-50 border-l border-slate-100 text-slate-800 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            {/* Ambient subtle color shapes */}
            <div className="absolute top-0 right-0 h-40 w-40 bg-blue-600/5 blur-3xl rounded-full"></div>
            
            <div className="space-y-6 z-10">
              <div className="flex justify-between items-center border-b border-slate-150 pb-4">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  Order Review
                </h4>
                <button onClick={onClose} className="hidden md:block text-slate-450 hover:text-slate-700 transition">
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Items Scroller inside summary drawer */}
              <div className="max-h-56 overflow-y-auto space-y-3 pr-1">
                {cartItems.map((item, idx) => {
                  const storageSurcharge = item.product.storageOptions?.find((s) => s.size === item.selectedStorage)?.priceSurcharge || 0;
                  const carrierDiscount = item.product.carriers?.find((c) => c.name === item.selectedCarrier)?.discount || 0;
                  const itemUnitPrice = item.product.basePrice + storageSurcharge - carrierDiscount;

                  return (
                    <div key={idx} className="flex gap-3 items-center justify-between text-xs py-1">
                      <div className="min-w-0 flex-1">
                        <span className="font-extrabold text-slate-800 block truncate">
                          {item.product.name}
                        </span>
                        <span className="text-[10px] text-slate-500 block mt-0.5 animate-in">
                          {item.selectedColor} {item.selectedStorage ? `| ${item.selectedStorage}` : ''}
                        </span>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <span className="font-black block text-slate-900">${(itemUnitPrice * item.quantity).toFixed(2)}</span>
                        <span className="text-[9px] text-slate-400 block mt-0.5">QTY: {item.quantity}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-slate-150 pt-5 space-y-2 text-xs">
                <div className="flex justify-between text-slate-500 font-medium">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {tradeInRebates > 0 && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>Trade-In Credit</span>
                    <span>-${tradeInRebates.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-500 font-medium">
                  <span>Standard Air Shipping</span>
                  <span className="text-emerald-400 font-bold">FREE</span>
                </div>
                <div className="flex justify-between text-slate-500 font-medium">
                  <span>Taxes (US sales/VAT)</span>
                  <span>Calculated on submission</span>
                </div>

                <div className="border-t border-slate-150 pt-4 flex justify-between items-baseline">
                  <span className="font-bold text-sm text-slate-500">Amount Due:</span>
                  <span className="text-2xl font-black text-slate-900">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Live finance quote promo */}
            <div className="mt-8 bg-white border border-slate-150 p-4 rounded-xl space-y-2 z-10 shadow-xs">
              <span className="text-[10px] font-bold tracking-widest text-[#2563eb] uppercase block">
                Samsung Financing Quote
              </span>
              <p className="text-xs text-slate-600 leading-relaxed">
                Based on your current cart value, you qualifies for{' '}
                <strong className="text-slate-900">${monthlyFinancePrice}/mo</strong> for 36 months at 0% APR on approval.
              </p>
              <div className="text-[9px] text-slate-400 italic">
                Subject to financing verification credits. Apply with zero impact on credit scorecard.
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
