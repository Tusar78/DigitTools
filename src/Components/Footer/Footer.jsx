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
    <footer className="bg-black relative pt-[120px] pb-[30px]">
      <div className="global-padding">
        <div className="container-regular">
          <div className="flex flex-col items-center">
            <div className="flex justify-between w-full">
              <div className="max-w-[350px] flex flex-col gap-4">
                <img
                  className="max-w-[180px] h-10"
                  src={logoLightImg}
                  alt="Footer Logo"
                />
                <p className="text-regular text-white/80">
                  Premium digital tools for creators, professionals, and
                  businesses. Work smarter with our suite of powerful tools.
                </p>
              </div>
              <div className="flex w-full max-w-[535px] justify-between">
                <div className="footer_menu max-w-[291px] flex flex-col gap-4">
                  <h2 className="text-h5 text-white font-medium">Product</h2>
                  <ul className=" text-white/60 flex flex-col gap-4">
                    <li>
                      <a href="#">Features</a>
                    </li>
                    <li>
                      <a href="#">Pricing</a>
                    </li>
                    <li>
                      <a href="#">Templates</a>
                    </li>
                    <li>
                      <a href="#">Integrations</a>
                    </li>
                  </ul>
                </div>
                <div className="footer_menu max-w-[291px] flex flex-col gap-4">
                  <h2 className="text-h5 text-white font-medium">Company</h2>
                  <ul className=" text-white/60 flex flex-col gap-4">
                    <li>
                      <a href="#">About</a>
                    </li>
                    <li>
                      <a href="#">Blog</a>
                    </li>
                    <li>
                      <a href="#">Careers</a>
                    </li>
                    <li>
                      <a href="#">Press</a>
                    </li>
                  </ul>
                </div>
                <div className="footer_menu max-w-[291px] flex flex-col gap-4">
                  <h2 className="text-h5 text-white font-medium">Resources</h2>
                  <ul className=" text-white/60 flex flex-col gap-4">
                    <li>
                      <a href="#">Documentation</a>
                    </li>
                    <li>
                      <a href="#">Help Center</a>
                    </li>
                    <li>
                      <a href="#">Community</a>
                    </li>
                    <li>
                      <a href="#">Contact</a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="footer_subscribe max-w-[220px]">
                <div className="max-w-[291px] flex flex-col gap-4 mb-5">
                  <h2 className="text-h5 text-white font-medium">Subscribe</h2>
                  <div className="flex gap-3 items-center">
                    <a href="#">
                      <img
                        className="w-10 h-10"
                        src={instagramImg}
                        alt="Social Media Img"
                      />
                    </a>
                    <a href="#">
                      <img
                        className="w-10 h-10"
                        src={facebookImg}
                        alt="Social Media Img"
                      />
                    </a>
                    <a href="#">
                      <img
                        className="w-10 h-10"
                        src={twitterImg}
                        alt="Social Media Img"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center text-regular text-[#fafafa]/50 mt-20 border-t border-t-[E5E7EB]/20 w-full pt-[30px]">
                <p>© 2026 Digitools. All rights reserved.</p>
                <div className="flex gap-5">
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms of Service</a>
                    <a href="#">Cookies</a>
                </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
