// import React from 'react';
import {
  facebookImg,
  instagramImg,
  logoLightImg,
  twitterImg,
} from "../../assets/Images";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="bg-black relative pt-16 md:pt-24 lg:pt-[120px] pb-[30px]">
      <div className="global-padding">
        <div className="container-regular">
          <div className="flex flex-col items-center">
            {/* Top Section: Brand + Menus + Social */}
            <div className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-8 w-full">
              {/* Brand Column */}
              <div className="w-full lg:max-w-[350px] flex flex-col gap-4">
                <img
                  className="max-w-[180px] h-10 object-contain"
                  src={logoLightImg}
                  alt="Footer Logo"
                />
                <p className="text-regular text-white/80">
                  Premium digital tools for creators, professionals, and
                  businesses. Work smarter with our suite of powerful tools.
                </p>
              </div>

              {/* Navigation Links Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 w-full lg:max-w-[535px]">
                <div className="footer_menu flex flex-col gap-4">
                  <h2 className="text-h5 text-white font-medium">Product</h2>
                  <ul className="text-white/60 flex flex-col gap-3 sm:gap-4">
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        Features
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        Pricing
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        Templates
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        Integrations
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="footer_menu flex flex-col gap-4">
                  <h2 className="text-h5 text-white font-medium">Company</h2>
                  <ul className="text-white/60 flex flex-col gap-3 sm:gap-4">
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        About
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        Blog
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        Careers
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        Press
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="footer_menu flex flex-col gap-4 col-span-2 sm:col-span-1">
                  <h2 className="text-h5 text-white font-medium">Resources</h2>
                  <ul className="text-white/60 flex flex-col gap-3 sm:gap-4">
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        Documentation
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        Help Center
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        Community
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover:text-white transition-colors">
                        Contact
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Social / Subscribe Column */}
              <div className="footer_subscribe w-full lg:max-w-[220px]">
                <div className="flex flex-col gap-4">
                  <h2 className="text-h5 text-white font-medium">Subscribe</h2>
                  <div className="flex gap-3 items-center">
                    <a href="#" aria-label="Instagram">
                      <img
                        className="w-10 h-10 hover:opacity-80 transition-opacity"
                        src={instagramImg}
                        alt="Instagram"
                      />
                    </a>
                    <a href="#" aria-label="Facebook">
                      <img
                        className="w-10 h-10 hover:opacity-80 transition-opacity"
                        src={facebookImg}
                        alt="Facebook"
                      />
                    </a>
                    <a href="#" aria-label="Twitter">
                      <img
                        className="w-10 h-10 hover:opacity-80 transition-opacity"
                        src={twitterImg}
                        alt="Twitter"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Copyright Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left text-regular text-[#fafafa]/50 mt-12 md:mt-16 lg:mt-20 border-t border-[#E5E7EB]/20 w-full pt-[30px]">
              <p>© 2026 Digitools. All rights reserved.</p>
              <div className="flex flex-wrap justify-center gap-4 sm:gap-5">
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
                <a href="#" className="hover:text-white transition-colors">
                  Cookies
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;