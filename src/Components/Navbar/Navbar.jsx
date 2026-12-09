import React, { useEffect, useState } from "react";
import { logoImg, shoppingCartImg } from "../../assets/Images";
import Button from "../Button/Button";

const Navbar = ({ navItems, cartValue }) => {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 140) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Prevents page content from jumping up when navbar becomes fixed */}
      {isSticky && <div className="h-[88px]" />}

      <section
        className={`section-navbar border-b border-b-dglBorder transition-all duration-300 ${
          isSticky
            ? "fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-sm"
            : "relative bg-white"
        }`}
      >
        <div className="global-padding">
          <div className="container-regular">
            <div className="navbar px-0 py-6">
              <div className="navbar-start">
                <div className="dropdown">
                  <div
                    tabIndex={0}
                    role="button"
                    className="btn btn-ghost lg:hidden"
                  >
                    <svg
                      aria-label="Menu"
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4 6h16M4 12h8m-8 6h16"
                      />
                    </svg>
                  </div>
                  <ul
                    tabIndex={-1}
                    className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
                  >
                    {navItems.map((item) => (
                      <li key={item.id}>
                        <a href={item.path}>{item.name}</a>
                      </li>
                    ))}
                  </ul>
                </div>
                <a href="/" className="w-full max-w-[180px] h-10">
                  <img src={logoImg} alt="Website Logo" />
                </a>
              </div>

              <div className="navbar-center hidden lg:flex">
                <ul className="flex font-semibold text-regular text-dglPrimary/90 gap-8">
                  {navItems.map((item) => (
                    <li key={item.id}>
                      <a href={item.path}>{item.name}</a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="navbar-end">
                <div className="flex gap-4 items-center">
                  <div className="relative">
                    <img
                      className="w-4 h-4"
                      src={shoppingCartImg}
                      alt="Shopping Cart Icon"
                    />

                    {cartValue ? (
                      <span className="absolute text-[10px] bg-dglSecondary w-4 h-4 flex items-center justify-center text-white rounded-full -top-3 -right-2.5">
                        {cartValue}
                      </span>
                    ) : (
                      ""
                    )}
                  </div>
                  <a
                    href="/login"
                    className="font-semibold text-regular text-dglPrimary/90"
                  >
                    Login
                  </a>
                  <Button
                    size="normal"
                    textColor="text-white"
                    bgColor="bg-[image:var(--gradient-primary)]"
                  >
                    Get Started
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Navbar;