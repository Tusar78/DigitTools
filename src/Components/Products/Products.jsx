import React, { useEffect, useState } from "react";
import Product from "../Product/Product";
import Cart from "../Cart/Cart";
import { toast } from "react-toastify";

const Products = ({ carts, setCarts }) => {
  const [products, setProducts] = useState([]);
  const [activeTab, setActiveTab] = useState("product");

  useEffect(() => {
    fetch("/products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const handleActiveTab = (value) => {
    setActiveTab(value);
  };

  const handleCarts = (id) => {
    const existingItem = carts.find((item) => item.id === id);

    if (existingItem) {
      setCarts((prevCart) =>
        prevCart.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
        ),
      );
      toast.info(`Updated "${existingItem.name}" quantity (${existingItem.quantity + 1})`);
    } else {
      const selectedProduct = products.find((product) => product.id === id);
      setCarts((prevCart) => [
        ...prevCart,
        { ...selectedProduct, quantity: 1 },
      ]);
      toast.success(`"${selectedProduct.name}" added to cart`);
    }
  };

  const handleQuantity = (id, type) => {
    const targetItem = carts.find((item) => item.id == id);

    setCarts((prevCarts) =>
      prevCarts
        .map((item) => {
          if (item.id == id) {
            const newQuantity =
              type === "plus" ? item.quantity + 1 : item.quantity - 1;
            return { ...item, quantity: newQuantity };
          }
          return item;
        })
        .filter((item) => item.quantity > 0),
    );

    // If quantity was 1 and user clicked minus, notify removal
    if (targetItem && type === "minus" && targetItem.quantity === 1) {
      toast.warn(`"${targetItem.name}" removed from cart`);
    }
  };

  const handleRemove = (id) => {
    const targetItem = carts.find((item) => item.id === id);
    setCarts((prevCart) => prevCart.filter((item) => item.id !== id));

    if (targetItem) {
      toast.error(`"${targetItem.name}" removed from cart`);
    }
  };

  return (
    <section id="products" className="products py-16 md:py-24">
      <div className="global-padding">
        <div className="container-regular">
          <div className="flex flex-col gap-12">
            {/* Section Header & Static Toggle Pill */}
            <div className="flex flex-col items-center text-center gap-4 max-w-[600px] mx-auto">
              <h2 className="text-h3 text-dglPrimary font-black">
                Premium Digital Tools
              </h2>
              <p className="text-regular text-dglTertiary">
                Choose from our curated collection of premium digital products
                designed to boost your productivity and creativity.
              </p>

              {/* Toggle Tab UI (Static as requested) */}
              <div className="inline-flex items-center p-1 bg-white border border-dglBorder rounded-full mt-2">
                <button
                  onClick={() => handleActiveTab("product")}
                  className={`px-6 py-[14px] rounded-full text-regular ${activeTab === "product" ? "font-bold text-white bg-[image:var(--gradient-primary)] cursor-pointer shadow-[0_3px_8px_0px_rgba(97,07,236,0.30)]" : "font-normal"}`}
                >
                  Products
                </button>
                <button
                  onClick={() => handleActiveTab("cart")}
                  className={`px-6 py-[14px] rounded-full text-regular ${activeTab === "cart" ? "font-bold text-white bg-[image:var(--gradient-primary)] cursor-pointer shadow-[0_3px_8px_0px_rgba(97,07,236,0.30)]" : "font-normal"}`}
                >
                  Cart <span>({carts.length})</span>
                </button>
              </div>
            </div>

            {/* 3-Column Product Grid */}
            {activeTab === "product" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px]">
                {products.map((product) => (
                  <Product
                    handleCarts={handleCarts}
                    key={product.id}
                    product={product}
                  />
                ))}
              </div>
            ) : (
              <Cart
                handleRemove={handleRemove}
                carts={carts}
                handleQuantity={handleQuantity}
                setCarts={setCarts}
                onBrowseProducts={() => setActiveTab("product")}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;