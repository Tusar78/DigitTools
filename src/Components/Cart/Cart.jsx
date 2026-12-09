import React from "react";
import Button from "../Button/Button";

import {
  FileText,
  Briefcase,
  Award,
  Code,
  Palette,
  Users,
  Mail,
  Sparkles,
  Mic,
  PenTool,
} from "lucide-react";

const iconMap = {
  "file-text": FileText,
  briefcase: Briefcase,
  award: Award,
  code: Code,
  palette: Palette,
  users: Users,
  mail: Mail,
  sparkles: Sparkles,
  mic: Mic,
};

const Cart = ({ carts, handleQuantity,handleRemove, setCarts }) => {


  return (
    <section className="cart py-10">
      <div className="global-padding">
        <div className="container-regular">
          <div className="bg-white border border-dglBorder rounded-2xl p-6 md:p-10 flex flex-col">
            {/* Cart Heading */}
            <h2 className="text-h5 font-bold text-dglPrimary">
              {carts.length ? "Your Cart" : "Your Cart is Empty"}
            </h2>

            {/* Cart Items List */}
            <div
              className={`${carts.length ? "flex flex-col gap-4 mt-4" : ""}`}
            >
              {carts.map((cart) => (
                <div className="flex items-center justify-between bg-[#F9FAFC] rounded-2xl p-4 sm:p-5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-white border border-gray-100 flex items-center justify-center shrink-0">
                      <PenTool className="w-5 h-5 text-[#7C3AED]" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <h3 className="text-h6 font-semibold text-dglPrimary">
                        {cart.name}
                      </h3>
                      <div className="text-regular text-dglTertiary font-medium flex gap-4">
                        ${cart.price} x {cart.quantity} = $
                        {cart.price * cart.quantity}
                        <div className="flex gap-2">
                          <span
                            onClick={() => handleQuantity(cart.id, "plus")}
                            className="w-6 h-6 border border-[#7C3AED] flex items-center justify-center rounded-[4px] text-[#7C3AED] hover:bg-[#7C3AED] hover:text-white cursor-pointer"
                          >
                            +
                          </span>
                          <span
                            onClick={() => handleQuantity(cart.id, "minus")}
                            className="w-6 h-6 border border-[#7C3AED] flex items-center justify-center rounded-[4px] text-[#7C3AED] hover:bg-[#7C3AED] hover:text-white cursor-pointer"
                          >
                            -
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleRemove(cart.id)}
                    className="text-regular font-bold text-[#FF3980] hover:underline cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {carts.length ? (
              <div className="w-full flex flex-col gap-4">
                {/* Total Row */}
                <div className="flex items-center justify-between pt-2">
                  <span className="text-regular text-dglTertiary">Total:</span>
                  <span className="text-h5 font-bold text-dglPrimary">
                    $
                    {carts.reduce(
                      (total, item) => total + item.price * item.quantity,
                      0,
                    )}
                  </span>
                </div>

                {/* Checkout Button */}
                <Button
                  width="w-full"
                  size="medium"
                  bgColor="bg-[image:var(--gradient-primary)]"
                  textColor="text-white"
                  onClick={() => setCarts([])}
                >
                  Proceed To Checkout
                </Button>
              </div>
            ) : (
              ""
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cart;
