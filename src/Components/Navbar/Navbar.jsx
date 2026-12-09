import React, { useEffect, useState } from "react";
import { Menu, X, Mail, Lock, User, LogOut, ArrowRight } from "lucide-react";
import { toast } from "react-toastify";
import { logoImg, shoppingCartImg } from "../../assets/Images";
import Button from "../Button/Button";

const Navbar = ({ navItems, cartValue }) => {
  const [isSticky, setIsSticky] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  // Sticky navbar trigger at 140px
  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 140);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Automatically close mobile drawer if resized to desktop (lg: 1024px)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close modal or mobile menu on Escape key & lock body scroll when modal is open
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsLoginOpen(false);
        setIsMobileMenuOpen(false);
      }
    };

    if (isLoginOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isLoginOpen]);

  // Smooth scroll helper
  const scrollToSection = (e, path) => {
    if (path.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(path);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
      setIsMobileMenuOpen(false);
    }
  };

  const openAuthModal = (signUpMode = false) => {
    setIsMobileMenuOpen(false);
    setIsSignUp(signUpMode);
    setIsLoginOpen(true);
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    const displayName =
      formData.name.trim() || formData.email.split("@")[0] || "User";
    setUser({ name: displayName, email: formData.email });
    setIsLoginOpen(false);
    setFormData({ name: "", email: "", password: "" });

    toast.success(
      isSignUp
        ? `Account created! Welcome to DigiTools, ${displayName}.`
        : `Welcome back, ${displayName}!`
    );
  };

  const handleLogout = () => {
    setUser(null);
    setIsMobileMenuOpen(false);
    toast.info("You have been logged out.");
  };

  return (
    <>
      {/* Prevents layout jump when navbar switches to fixed */}
      {isSticky && <div className="h-[80px] lg:h-[88px]" />}

      <header
        className={`section-navbar border-b border-dglBorder transition-all duration-300 ${
          isSticky
            ? "fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-sm"
            : "relative bg-white z-40"
        }`}
      >
        <div className="global-padding">
          <div className="container-regular">
            <nav className="flex items-center justify-between py-4 lg:py-6">
              {/* Left: Brand Logo */}
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  setIsMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="w-36 sm:w-44 shrink-0"
              >
                <img
                  src={logoImg}
                  alt="DigiTools Logo"
                  className="w-full h-auto object-contain"
                />
              </a>

              {/* Center: Desktop Navigation Links */}
              <ul className="hidden lg:flex items-center gap-8 font-semibold text-regular text-dglPrimary/90">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.path}
                      onClick={(e) => scrollToSection(e, item.path)}
                      className="hover:text-dglSecondary transition-colors duration-200"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Right: Cart, Desktop Auth/CTA & Mobile Hamburger Toggle */}
              <div className="flex items-center gap-3 sm:gap-5">
                {/* Shopping Cart Icon Button */}
                <a
                  href="#products"
                  onClick={(e) => scrollToSection(e, "#products")}
                  aria-label="View Cart"
                  className="relative p-2 rounded-full hover:bg-dglSectionBG transition-colors cursor-pointer"
                >
                  <img
                    className="w-5 h-5"
                    src={shoppingCartImg}
                    alt="Shopping Cart"
                  />
                  {cartValue > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 bg-dglSecondary text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow-xs">
                      {cartValue}
                    </span>
                  )}
                </a>

                {/* Desktop Login / User Pill */}
                <div className="hidden lg:flex items-center gap-5">
                  {user ? (
                    <div className="flex items-center gap-2.5 bg-dglSectionBG border border-dglLight px-3.5 py-1.5 rounded-full">
                      <span className="w-6 h-6 rounded-full bg-[image:var(--gradient-primary)] text-white text-xs font-bold flex items-center justify-center uppercase">
                        {user.name.charAt(0)}
                      </span>
                      <span className="text-sm font-semibold text-dglPrimary">
                        {user.name}
                      </span>
                      <button
                        type="button"
                        onClick={handleLogout}
                        title="Logout"
                        className="text-dglTertiary hover:text-red-500 transition-colors cursor-pointer ml-0.5"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openAuthModal(false)}
                      className="font-semibold text-regular text-dglPrimary/90 hover:text-dglSecondary transition-colors cursor-pointer"
                    >
                      Login
                    </button>
                  )}

                  <Button
                    size="py-2.5 px-6"
                    textColor="text-white"
                    bgColor="bg-[image:var(--gradient-primary)]"
                    onClick={(e) => scrollToSection(e, "#products")}
                  >
                    Get Started
                  </Button>
                </div>

                {/* Mobile & Tablet Animated Hamburger Toggle Button */}
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                  aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                  aria-expanded={isMobileMenuOpen}
                  className="lg:hidden w-10 h-10 rounded-xl border border-dglBorder bg-dglSectionBG hover:border-dglLight flex items-center justify-center text-dglPrimary transition-colors cursor-pointer"
                >
                  {isMobileMenuOpen ? (
                    <X className="w-5 h-5 text-dglSecondary" />
                  ) : (
                    <Menu className="w-5 h-5" />
                  )}
                </button>
              </div>
            </nav>
          </div>
        </div>

        {/* Smooth Slide-Down Mobile & Tablet Menu Drawer */}
        <div
          className={`lg:hidden grid transition-all duration-300 ease-in-out bg-white border-t border-dglBorder ${
            isMobileMenuOpen
              ? "grid-rows-[1fr] opacity-100 shadow-lg"
              : "grid-rows-[0fr] opacity-0 border-t-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="global-padding py-6 flex flex-col gap-5">
              {/* Mobile Nav Links */}
              <ul className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.path}
                      onClick={(e) => scrollToSection(e, item.path)}
                      className="flex items-center justify-between py-2.5 px-3 rounded-xl font-semibold text-regular text-dglPrimary hover:bg-dglSectionBG hover:text-dglSecondary transition-colors"
                    >
                      <span>{item.name}</span>
                      <ArrowRight className="w-4 h-4 text-dglTertiary" />
                    </a>
                  </li>
                ))}
              </ul>

              {/* Divider */}
              <div className="h-px bg-dglBorder w-full" />

              {/* Mobile Auth & Primary CTA */}
              {user ? (
                <div className="flex items-center justify-between bg-dglSectionBG border border-dglLight p-3.5 rounded-xl">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[image:var(--gradient-primary)] text-white text-sm font-bold flex items-center justify-center uppercase">
                      {user.name.charAt(0)}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-dglPrimary">
                        {user.name}
                      </p>
                      <p className="text-xs text-dglTertiary">{user.email}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center gap-1.5 text-xs font-semibold text-red-500 px-3 py-1.5 rounded-lg hover:bg-red-50 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Logout
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => openAuthModal(false)}
                    className="w-full py-3 px-6 rounded-full border border-dglLight bg-dglSectionBG font-semibold text-regular text-dglPrimary hover:border-dglSecondary hover:text-dglSecondary transition-colors cursor-pointer"
                  >
                    Login
                  </button>
                  <Button
                    width="w-full"
                    size="py-3 px-6"
                    textColor="text-white"
                    bgColor="bg-[image:var(--gradient-primary)]"
                    onClick={(e) => scrollToSection(e, "#products")}
                  >
                    Get Started
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Backdrop overlay when mobile menu is open */}
      {isMobileMenuOpen && (
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 bg-dglPrimary/20 backdrop-blur-[1px] z-30 lg:hidden"
        />
      )}

      {/* Login / Sign Up Popup Modal */}
      {isLoginOpen && (
        <div
          onClick={() => setIsLoginOpen(false)}
          className="fixed inset-0 z-50 bg-dglPrimary/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-dglBorder rounded-2xl w-full max-w-md p-6 sm:p-8 shadow-2xl relative"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsLoginOpen(false)}
              aria-label="Close modal"
              className="w-8 h-8 rounded-full bg-dglSectionBG hover:bg-dglLight/50 flex items-center justify-center text-dglPrimary absolute top-5 right-5 cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Header */}
            <div className="mb-6">
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold bg-[image:var(--gradient-primary-10)] text-dglSecondary mb-3">
                {isSignUp ? "Create Account" : "Welcome Back"}
              </span>
              <h3 className="text-h4 font-bold text-dglPrimary">
                {isSignUp ? "Join DigiTools" : "Log in to DigiTools"}
              </h3>
              <p className="text-sm text-dglTertiary mt-1">
                {isSignUp
                  ? "Create a free account to save your kits and downloads."
                  : "Enter your credentials to access your purchased tools."}
              </p>
            </div>

            {/* Auth Form */}
            <form onSubmit={handleAuthSubmit} className="flex flex-col gap-4">
              {isSignUp && (
                <div>
                  <label className="block text-xs font-semibold text-dglPrimary mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-dglTertiary absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      placeholder="Alex Morgan"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full pl-10 pr-4 py-2.5 text-sm border border-dglBorder rounded-xl bg-dglSectionBG/50 focus:bg-white focus:outline-none focus:border-dglSecondary transition-colors"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-dglPrimary mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-dglTertiary absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full pl-10 pr-4 py-2.5 text-sm border border-dglBorder rounded-xl bg-dglSectionBG/50 focus:bg-white focus:outline-none focus:border-dglSecondary transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-dglPrimary mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-dglTertiary absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                    className="w-full pl-10 pr-4 py-2.5 text-sm border border-dglBorder rounded-xl bg-dglSectionBG/50 focus:bg-white focus:outline-none focus:border-dglSecondary transition-colors"
                  />
                </div>
              </div>

              <Button
                type="submit"
                width="w-full"
                size="py-3 px-6"
                bgColor="bg-[image:var(--gradient-primary)]"
                textColor="text-white"
                className="mt-2"
              >
                {isSignUp ? "Create Account" : "Sign In"}
              </Button>
            </form>

            {/* Toggle Login / Sign Up */}
            <p className="text-center text-xs text-dglTertiary mt-5">
              {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
              <button
                type="button"
                onClick={() => setIsSignUp(!isSignUp)}
                className="font-semibold text-dglSecondary hover:underline cursor-pointer"
              >
                {isSignUp ? "Log in" : "Sign up"}
              </button>
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;