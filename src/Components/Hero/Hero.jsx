import React from "react";
import { bannerImg, ringImg } from "../../assets/Images";
import { Play } from "lucide-react";
import Button from "../Button/Button";

const Hero = () => {
  return (
    <section className="section-hero py-20">
      <div className="global-padding">
        <div className="container-regular">
          <div className="flex flex-col md:flex-row justify-between gap-10 md:6 items-center">
            <div className="w-full max-w-[640px] flex flex-col gap-8">
              <div className="flex flex-col gap-4 items-start">
                <div className="bg-dglLight px-4 py-2 rounded-full flex items-center gap-1">
                  <img className="w-4 h-4" src={ringImg} alt="Ring Icon" />
                  <span className="bg-[image:var(--gradient-primary)] bg-clip-text text-transparent font-medium">
                    New: AI-Powered Tools Available
                  </span>
                </div>
                <h2 className="text-h1 font-black">
                  Supercharge Your Digital Workflow
                </h2>
                <p className="text-large max-w-[560px] text-dglTertiary">
                  Access premium AI tools, design assets, templates, and
                  productivity software—all in one place. Start creating faster
                  today. Explore Products
                </p>
              </div>
              <div className="flex items-center gap-4 flex-wrap">
                <Button size="medium">Explore Products</Button>
                <a
                  href="#"
                  className="p-[1px] bg-[image:var(--gradient-primary)] rounded-full overflow-hidden"
                >
                  <div className="py-[14px] px-[15px] bg-white rounded-full overflow-hidden flex items-center gap-2.5">
                    <Play
                      strokeWidth={1.75}
                      className="w-5 h-5 bg-[image:var(--gradient-primary)] bg-clip-text"
                    />
                    <span className="bg-[image:var(--gradient-primary)] bg-clip-text text-transparent">
                      Watch Demo
                    </span>
                  </div>
                </a>
              </div>
            </div>
            <div>
              <div className="hover-3d">
                {/* content */}
                <figure className="w-full max-w-[500px] max-h-[590px] rounded-2xl">
                  <img
                    src={bannerImg}
                    alt="Hero Img"
                  />
                </figure>
                {/* 8 empty divs needed for the 3D effect */}
                <div></div>
                <div></div>
                <div></div>
                <div></div>
                <div></div>
                <div></div>
                <div></div>
                <div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
