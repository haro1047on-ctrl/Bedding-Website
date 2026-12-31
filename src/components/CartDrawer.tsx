import React, { useRef, useState } from 'react';
import { CartItem } from '../types';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, ShieldCheck, Check, ImageOff } from 'lucide-react';
import { formatPKR, FREE_SHIPPING_THRESHOLD_PKR } from '../utils/format';
import { useAnimatedMount } from '../hooks/useMotion';
import { useDialog } from '../hooks/useDialog';
import { getColourwayImage } from '../utils/colourway';
import { shopifyImageAtWidth } from '../utils/images';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, newQty: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
  onExplore: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  onExplore,
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');
  const { rendered, visible } = useAnimatedMount(isOpen, 180);

  const panelRef = useRef<HTMLDivElement>(null);
  useDialog(isOpen, onClose, panelRef);

  if (!rendered) return null;

  // Subtotal calculation using explicit unitPrice
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  // Free shipping threshold is Rs. 15,000
  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD_PKR;
  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD_PKR - subtotal);
  const shippingProgress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD_PKR) * 100));

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    const code = promoCode.trim().toUpperCase();
    if (code === 'LOOMHOUSE10' || code === 'ATELIER10') {
      setPromoDiscount(0.10);
      setPromoApplied(true);
    } else {
      setPromoError('Please enter a valid code.');
    }
  };

  const discountAmount = Math.round(subtotal * promoDiscount);
  const standardShippingFee = isFreeShipping ? 0 : 800;
  const finalTotal = subtotal - discountAmount + standardShippingFee;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-umber/50 backdrop-blur-sm transition-opacity duration-200 ease-loom-out ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />

      {/* Slide-over Panel */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Your Bedding Bag"
          className={`w-screen max-w-md bg-chalk border-l border-sand-border shadow-drawer flex flex-col justify-between transition-transform duration-[220ms] ease-loom-drawer ${
            visible ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-sand-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <ShoppingBag className="w-5 h-5 text-umber" />
                <h3 className="font-serif text-xl sm:text-2xl text-umber font-normal">
                  Your Bedding Bag
                </h3>
                <span className="text-xs font-sans text-umber/75 tabular-nums">
                  ({items.reduce((acc, i) => acc + i.quantity, 0)})
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center p-2 text-umber/75 hover:text-umber hover:bg-porcelain rounded-xs press-scale"
                aria-label="Close cart drawer"
              >
                <X className="w-5 h-5 stroke-[1.5]" />
              </button>
            </div>

            {/* Free Shipping Progress Meter (transform scaleX) */}
            <div className="mt-4 p-3.5 bg-porcelain border border-sand-border rounded-xs text-xs font-sans space-y-2">
              <div className="flex justify-between items-center text-umber">
                {isFreeShipping ? (
                  <span className="font-medium text-umber flex items-center space-x-1.5">
                    <Check className="w-3.5 h-3.5 text-umber" />
                    <span>Complimentary Express Delivery Unlocked</span>
                  </span>
                ) : (
                  <span>
                    Add <strong className="text-umber font-semibold">{formatPKR(amountToFreeShipping)}</strong> more for free delivery
                  </span>
                )}
                <span className="text-[11px] text-umber/75 font-medium tabular-nums">{shippingProgress}%</span>
              </div>
              <div className="w-full bg-sand-border h-1.5 rounded-xs overflow-hidden">
                <div 
                  className="bg-umber h-full w-full origin-left transition-transform duration-500 ease-loom-out"
                  style={{ transform: `scaleX(${shippingProgress / 100})` }}
                />
              </div>
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 divide-y divide-sand-border">
            {items.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-12 h-12 mx-auto rounded-xs bg-porcelain flex items-center justify-center text-umber/75 border border-sand-border">
                  <ShoppingBag className="w-6 h-6 stroke-[1.2]" />
                </div>
                <h4 className="font-serif text-xl text-umber font-normal">
                  Your bag is currently empty
                </h4>
                <p className="text-xs text-soft-graphite/75 font-sans max-w-xs mx-auto">
                  Discover our pure French flax duvets, crisp percale sheets, and tactile layered throws.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onExplore();
                  }}
                  className="mt-2 px-6 py-2.5 bg-umber text-porcelain text-xs font-sans uppercase tracking-widest font-medium hover:bg-soft-graphite rounded-xs press-scale"
                >
                  Explore Bestsellers
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="py-4 flex space-x-4">
                  {/* Thumbnail (Strict colourway image resolution) */}
                  {getColourwayImage(item.selectedColor) ? (
                    <img
                      src={shopifyImageAtWidth(getColourwayImage(item.selectedColor), 320)}
                      loading="lazy"
                      decoding="async"
                      width={160}
                      height={192}
                      alt={`${item.product.name} in ${item.selectedColor.name}`}
                      className="w-20 h-24 object-cover bg-oat-stone/30 border border-sand-border rounded-xs flex-shrink-0"
                    />
                  ) : (
                    <div className="w-20 h-24 bg-porcelain border border-sand-border rounded-xs flex-shrink-0 flex flex-col items-center justify-center p-1 text-center">
                      <ImageOff className="w-4 h-4 text-umber/75 mb-1" />
                      <span className="text-[9px] text-umber/75 uppercase font-sans">
                        {item.selectedColor.name}
                      </span>
                    </div>
                  )}

                  {/* Item Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="font-serif text-base text-umber font-normal line-clamp-1">
                          {item.product.name}
                        </h4>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          className="text-umber/75 hover:text-umber p-2 -mr-1.5 press-scale rounded-xs"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="text-xs text-soft-graphite/70 font-sans mt-0.5">
                        Hue: {item.selectedColor.name} · Size: {item.selectedSize}
                      </p>
                      <span className="text-[11px] text-olive-ink font-sans">
                        {item.product.material}
                      </span>
                      {item.suiteLayer && (
                        <span className="block text-[11px] text-soft-graphite/70 font-sans">
                          Bed Studio · {item.suiteLayer}
                        </span>
                      )}
                    </div>

                    {/* Quantity Controls & Price in PKR */}
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center border border-sand-border bg-porcelain rounded-xs">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          className="min-w-[32px] min-h-[32px] inline-flex items-center justify-center p-1.5 text-umber hover:bg-white/60 press-scale"
                          aria-label="Decrease item quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-sans font-medium text-umber tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="min-w-[32px] min-h-[32px] inline-flex items-center justify-center p-1.5 text-umber hover:bg-white/60 press-scale"
                          aria-label="Increase item quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="font-sans text-sm sm:text-base font-semibold text-umber block">
                          {formatPKR(item.unitPrice * item.quantity)}
                        </span>
                        {item.quantity > 1 && (
                          <span className="text-[10px] text-umber/50 font-sans block">
                            {formatPKR(item.unitPrice)} each
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout Summary */}
          {items.length > 0 && (
            <div className="p-5 sm:p-6 border-t border-sand-border bg-porcelain space-y-4">
              
              {/* Promo Code Input */}
              {!promoApplied ? (
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <div className="relative flex-1">
                    <label htmlFor="promo-input" className="sr-only">Privilege code</label>
                    <input
                      id="promo-input"
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Privilege code"
                      className="w-full px-3 py-2 bg-chalk border border-sand-border rounded-xs text-xs text-soft-graphite uppercase placeholder:normal-case focus:border-umber focus-visible:outline-1 focus-visible:outline-umber"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-umber text-porcelain text-xs font-sans uppercase tracking-wider hover:bg-soft-graphite rounded-xs press-scale font-medium"
                  >
                    Apply
                  </button>
                </form>
              ) : (
                <div className="flex items-center justify-between text-xs text-olive-ink font-sans bg-olive-ink/10 p-2.5 border border-olive-ink/20 rounded-xs">
                  <span>Privilege Code {promoCode.trim().toUpperCase() || 'LOOMHOUSE10'} Applied (10% Off)</span>
                  <button onClick={() => { setPromoApplied(false); setPromoDiscount(0); }} className="text-umber/75 hover:text-umber text-[11px] underline">
                    Remove
                  </button>
                </div>
              )}
              {promoError && <p role="alert" className="text-[11px] text-terracotta">{promoError}</p>}

              {/* Subtotals & Calculations in PKR */}
              <div className="space-y-1.5 text-xs font-sans text-soft-graphite">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-umber font-medium tabular-nums">{formatPKR(subtotal)}</span>
                </div>

                {promoApplied && (
                  <div className="flex justify-between text-terracotta">
                    <span>Privilege Discount (10%)</span>
                    <span className="tabular-nums">-{formatPKR(discountAmount)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Shipping Across Pakistan</span>
                  <span className="text-umber font-medium tabular-nums">
                    {isFreeShipping ? 'Complimentary Express' : formatPKR(standardShippingFee)}
                  </span>
                </div>

                <div className="flex justify-between text-sm font-semibold text-umber pt-2.5 border-t border-sand-border">
                  <span>Estimated Total (PKR)</span>
                  <span className="font-sans text-xl font-semibold text-umber tracking-tight tabular-nums">
                    {formatPKR(finalTotal)}
                  </span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                type="button"
                onClick={onCheckout}
                className="w-full py-4 bg-umber text-porcelain hover:bg-soft-graphite text-xs font-sans uppercase tracking-widest font-semibold rounded-xs press-scale flex items-center justify-center space-x-2 shadow-subtle"
              >
                <span>Proceed to Secure Checkout</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <div className="text-center text-[11px] text-umber/70 font-sans flex items-center justify-center space-x-2">
                <ShieldCheck className="w-3.5 h-3.5 text-olive-ink" />
                <span>Direct Loomhouse Fulfillment · 100% Natural Fibres</span>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
