import React, { useState } from "react";
import {
  PenTool,
  Sparkles,
  Code,
  Layers,
  FileText,
  Palette,
  Cpu,
  Briefcase,
  BarChart3,
  Globe,
  Zap,
  Package,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ShieldCheck,
  Tag,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import { toast } from "react-toastify";
import Button from "../Button/Button";

// Maps JSON icon string names (e.g., "PenTool", "Code") to Lucide components
const ICON_MAP = {
  PenTool,
  Sparkles,
  Code,
  Layers,
  FileText,
  Palette,
  Cpu,
  Briefcase,
  BarChart3,
  Globe,
  Zap,
  Package,
};

const DynamicIcon = ({ iconName }) => {
  // Support image URLs if your JSON ever passes an image path
  if (
    typeof iconName === "string" &&
    (iconName.startsWith("/") ||
      iconName.startsWith("http") ||
      iconName.startsWith("data:"))
  ) {
    return (
      <img
        src={iconName}
        alt="Product icon"
        className="w-6 h-6 object-contain"
      />
    );
  }

  const IconComponent = ICON_MAP[iconName] || Package;
  return <IconComponent className="w-5 h-5 text-dglSecondary" />;
};

const Cart = ({
  carts,
  handleQuantity,
  handleRemove,
  setCarts,
  onBrowseProducts,
}) => {
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState("");
  const [orderSuccess, setOrderSuccess] = useState(false);

  const totalItems = carts.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = carts.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const discountAmount = appliedPromo ? Math.round(subtotal * 0.2) : 0;
  const finalTotal = Math.max(0, subtotal - discountAmount);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === "SAVE20") {
      setAppliedPromo("SAVE20");
      setPromoError("");
      setPromoInput("");
      toast.success('Promo code "SAVE20" applied! 20% discount unlocked.');
    } else {
      setPromoError('Invalid code. Try "SAVE20" for 20% off.');
      toast.error("Invalid promo code.");
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    toast.info("Promo code removed.");
  };

  const handleClearCart = () => {
    setCarts([]);
    setAppliedPromo(null);
    toast.warn("All items cleared from your cart.");
  };

  const handleCheckout = () => {
    setCarts([]);
    setAppliedPromo(null);
    setOrderSuccess(true);
    toast.success("Order confirmed! Your digital tools are ready.");
  };

  const handleReturnToShop = () => {
    setOrderSuccess(false);
    if (onBrowseProducts) {
      onBrowseProducts();
    } else {
      const target = document.querySelector("#products");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="cart py-10 md:py-14">
      <div className="global-padding">
        <div className="container-regular">
          {/* State 1: Order Confirmation View */}
          {orderSuccess && carts.length === 0 ? (
            <div className="bg-white border border-dglBorder rounded-2xl p-8 md:p-14 text-center max-w-2xl mx-auto shadow-sm">
              <div className="w-16 h-16 rounded-full bg-[image:var(--gradient-primary-10)] border border-dglLight flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="w-8 h-8 text-dglSecondary" />
              </div>
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold bg-dglLight/70 text-dglSecondary mb-3">
                Order Confirmed
              </span>
              <h2 className="text-h4 font-bold text-dglPrimary mb-2">
                Thank You For Your Purchase!
              </h2>
              <p className="text-regular text-dglTertiary max-w-md mx-auto mb-8">
                Your digital tools and license keys are ready. You can access
                and download your files immediately.
              </p>
              <Button
                size="py-3 px-7"
                bgColor="bg-[image:var(--gradient-primary)]"
                textColor="text-white"
                onClick={handleReturnToShop}
                className="inline-flex items-center gap-2 font-semibold"
              >
                <span>Continue Exploring Tools</span>
              </Button>
            </div>
          ) : carts.length === 0 ? (
            /* State 2: Classic Empty Cart View */
            <div className="bg-white border border-dglBorder rounded-2xl p-8 md:p-16 text-center max-w-2xl mx-auto">
              <div className="w-16 h-16 rounded-2xl bg-dglSectionBG border border-dglBorder flex items-center justify-center mx-auto mb-5">
                <ShoppingBag className="w-7 h-7 text-dglTertiary" />
              </div>
              <h2 className="text-h5 font-bold text-dglPrimary mb-2">
                Your Cart is Currently Empty
              </h2>
              <p className="text-regular text-dglTertiary max-w-md mx-auto mb-7">
                Looks like you haven’t added any digital tools or templates yet.
                Explore our curated collection to get started.
              </p>
              <Button
                size="py-3 px-7"
                bgColor="bg-[image:var(--gradient-primary)]"
                textColor="text-white"
                onClick={handleReturnToShop}
                className="font-semibold"
              >
                Browse Digital Tools
              </Button>
            </div>
          ) : (
            /* State 3: Active Two-Column Classic Cart & Order Summary */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column (7 cols): Cart Line Items */}
              <div className="lg:col-span-7 bg-white border border-dglBorder rounded-2xl p-5 sm:p-8">
                {/* Header */}
                <div className="flex items-center justify-between pb-5 mb-6 border-b border-dglBorder">
                  <div>
                    <h2 className="text-h5 font-bold text-dglPrimary">
                      Shopping Cart
                    </h2>
                    <p className="text-xs sm:text-sm text-dglTertiary mt-0.5">
                      {totalItems} {totalItems === 1 ? "item" : "items"} ready
                      for instant download
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleClearCart}
                    className="text-xs font-semibold text-dglTertiary hover:text-red-500 transition-colors cursor-pointer"
                  >
                    Clear All
                  </button>
                </div>

                {/* Items List */}
                <div className="flex flex-col gap-4">
                  {carts.map((cart) => (
                    <div
                      key={cart.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-dglSectionBG border border-dglBorder hover:border-dglLight rounded-2xl p-4 sm:p-5 transition-colors"
                    >
                      {/* Left: Dynamic Icon + Title + Unit Price */}
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-[image:var(--gradient-primary-10)] border border-dglLight/70 flex items-center justify-center shrink-0">
                          <DynamicIcon iconName={cart.icon} />
                        </div>

                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-h6 font-bold text-dglPrimary">
                              {cart.name}
                            </h3>
                            {cart.tag && (
                              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white border border-dglBorder text-dglSecondary">
                                {cart.tag}
                              </span>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm text-dglTertiary mt-1">
                            ${cart.price} / license
                          </p>
                        </div>
                      </div>

                      {/* Right: Quantity Stepper + Line Subtotal + Remove */}
                      <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-5 pt-3 sm:pt-0 border-t sm:border-t-0 border-dglBorder">
                        {/* Unified Stepper Pill */}
                        <div className="inline-flex items-center bg-white border border-dglBorder rounded-lg p-1">
                          <button
                            type="button"
                            onClick={() => handleQuantity(cart.id, "minus")}
                            aria-label="Decrease quantity"
                            className="w-7 h-7 rounded-md flex items-center justify-center text-dglPrimary hover:bg-dglSectionBG hover:text-dglSecondary transition-colors cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-sm font-bold text-dglPrimary select-none">
                            {cart.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleQuantity(cart.id, "plus")}
                            aria-label="Increase quantity"
                            className="w-7 h-7 rounded-md flex items-center justify-center text-dglPrimary hover:bg-dglSectionBG hover:text-dglSecondary transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Line Item Total */}
                        <span className="text-regular font-bold text-dglPrimary min-w-[64px] text-right">
                          ${cart.price * cart.quantity}
                        </span>

                        {/* Remove Icon Button */}
                        <button
                          type="button"
                          onClick={() => handleRemove(cart.id)}
                          aria-label={`Remove ${cart.name}`}
                          title="Remove item"
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-dglTertiary hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column (5 cols): Sticky Order Summary */}
              <div className="lg:col-span-5 bg-white border border-dglBorder rounded-2xl p-5 sm:p-8 lg:sticky lg:top-28">
                <h3 className="text-h5 font-bold text-dglPrimary pb-5 mb-5 border-b border-dglBorder">
                  Order Summary
                </h3>

                {/* Promo Code Input */}
                <form onSubmit={handleApplyPromo} className="mb-6">
                  <label className="block text-xs font-semibold text-dglPrimary mb-2">
                    Promo Code
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-4 h-4 text-dglTertiary absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Enter SAVE20"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 text-sm border border-dglBorder rounded-xl bg-dglSectionBG/60 focus:bg-white focus:outline-none focus:border-dglSecondary transition-colors"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-xl border border-dglLight bg-dglSectionBG hover:border-dglSecondary text-sm font-semibold text-dglSecondary transition-colors cursor-pointer shrink-0"
                    >
                      Apply
                    </button>
                  </div>
                  {promoError && (
                    <p className="text-xs text-red-500 mt-1.5">{promoError}</p>
                  )}
                  {appliedPromo && (
                    <div className="flex items-center justify-between text-xs font-semibold text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2 mt-2">
                      <span>Code "{appliedPromo}" applied (20% OFF)</span>
                      <button
                        type="button"
                        onClick={handleRemovePromo}
                        className="underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                </form>

                {/* Price Breakdown */}
                <div className="flex flex-col gap-3 text-sm pb-5 mb-5 border-b border-dglBorder">
                  <div className="flex items-center justify-between text-dglTertiary">
                    <span>Subtotal ({totalItems} items)</span>
                    <span className="font-semibold text-dglPrimary">
                      ${subtotal}
                    </span>
                  </div>

                  {appliedPromo && (
                    <div className="flex items-center justify-between text-emerald-600">
                      <span>Discount (20%)</span>
                      <span className="font-semibold">-${discountAmount}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-dglTertiary">
                    <span>Digital Delivery</span>
                    <span className="font-semibold text-dglSecondary">
                      Instant (Free)
                    </span>
                  </div>
                </div>

                {/* Grand Total */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-regular font-bold text-dglPrimary block">
                      Total Due
                    </span>
                    <span className="text-xs text-dglTertiary">
                      Includes commercial license
                    </span>
                  </div>
                  <span className="text-h4 font-extrabold text-dglPrimary">
                    ${finalTotal}
                  </span>
                </div>

                {/* Primary Checkout CTA */}
                <Button
                  width="w-full"
                  size="py-3.5 px-6"
                  bgColor="bg-[image:var(--gradient-primary)]"
                  textColor="text-white"
                  onClick={handleCheckout}
                  className="font-semibold shadow-md hover:shadow-lg transition-all duration-300"
                >
                  Proceed To Checkout
                </Button>

                {/* Trust Footer */}
                <div className="flex items-center justify-center gap-2 text-xs text-dglTertiary mt-4">
                  <ShieldCheck className="w-4 h-4 text-dglSecondary shrink-0" />
                  <span>14-day money-back guarantee • Instant access</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Cart;