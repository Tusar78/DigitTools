import React from "react";
import { PenTool, Palette } from "lucide-react";
import Button from "../Button/Button";

const Cart = () => {
  return (
    <section className="cart py-10">
      <div className="global-padding">
        <div className="container-regular">
          <div className="bg-white border border-dglBorder rounded-2xl p-6 md:p-10 flex flex-col gap-6">
            {/* Cart Heading */}
            <h2 className="text-h5 font-bold text-dglPrimary">Your Cart</h2>

            {/* Cart Items List */}
            <div className="flex flex-col gap-4">
              {/* Item 1 */}
              <div className="flex items-center justify-between bg-[#F9FAFC] rounded-2xl p-4 sm:p-5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white border border-gray-100 flex items-center justify-center shrink-0">
                    <PenTool className="w-5 h-5 text-[#7C3AED]" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-h6 font-semibold text-dglPrimary">
                      AI Writing Pro
                    </h3>
                    <span className="text-regular text-dglTertiary font-medium">
                      $29
                    </span>
                  </div>
                </div>

                <button className="text-regular font-bold text-[#FF3980] hover:underline cursor-pointer">
                  Remove
                </button>
              </div>

              {/* Item 2 */}
              <div className="flex items-center justify-between bg-[#F9FAFB] rounded-2xl p-4 sm:px-6 sm:py-5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white border border-gray-100 flex items-center justify-center shrink-0">
                    <Palette className="w-5 h-5 text-[#7C3AED]" />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <h3 className="text-h6 font-semibold text-dglPrimary">
                      Design Templates Pack
                    </h3>
                    <span className="text-regular text-dglTertiary font-medium">
                      $49
                    </span>
                  </div>
                </div>

                <button className="text-regular font-bold text-[#FF3980] hover:underline cursor-pointer">
                  Remove
                </button>
              </div>
            </div>

            {/* Total Row */}
            <div className="flex items-center justify-between pt-2">
              <span className="text-regular text-dglTertiary">
                Total:
              </span>
              <span className="text-h5 font-bold text-dglPrimary">$78</span>
            </div>

            {/* Checkout Button */}
            <Button
              width="w-full"
              size="medium"
              bgColor="bg-[image:var(--gradient-primary)]"
              textColor="text-white"
            >
              Proceed To Checkout
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cart;