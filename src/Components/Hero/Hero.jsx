import React from "react";
import { ringImg } from "../../assets/Images";
import { Play } from "lucide-react";

const Hero = () => {
  return (
    <section className="section-hero py-20">
      <div className="global-padding">
        <div className="container-regular">
          <div className="flex justify-between gap-6">
            <div className="w-full max-w-[640px] flex flex-col gap-8">
              <div className="flex flex-col gap-4 items-start">
                <div className="bg-dglLight px-4 py-2 rounded-full flex items-center gap-1">
                  <img className="w-4 h-4" src={ringImg} alt="Ring Icon" />
                  <span className="bg-[image:var(--gradient-primary)] bg-clip-text text-transparent font-medium">New: AI-Powered Tools Available</span>
                </div>
                <h2 className="text-h1 font-black">Supercharge Your Digital Workflow</h2>
                <p className="text-large pr-4 text-dglTertiary">
                  Access premium AI tools, design assets, templates, and
                  productivity software—all in one place. Start creating faster
                  today. Explore Products
                </p>
              </div>
              <div>
                <a href="#">Explore Products</a>
                <a href="#">
                    <Play strokeWidth={1.75} />
                    <span>Watch Demo</span>
                </a>
              </div>
            </div>
            <div>
              <a href="#" className="hover-3d my-12 mx-2 cursor-pointer">
                {/* content */}
                <div className="card w-96 bg-black text-white bg-[radial-gradient(circle_at_bottom_left,#ffffff04_35%,transparent_36%),radial-gradient(circle_at_top_right,#ffffff04_35%,transparent_36%)] bg-size-[4.95em_4.95em]">
                  <div className="card-body">
                    <div className="flex justify-between mb-10">
                      <div className="font-bold">BANK OF LATVERIA</div>
                      <div className="text-5xl opacity-10">❁</div>
                    </div>
                    <div className="text-lg mb-4 opacity-40">
                      0210 8820 1150 0222
                    </div>
                    <div className="flex justify-between">
                      <div>
                        <div className="text-xs opacity-20">CARD HOLDER</div>
                        <div>VICTOR VON D.</div>
                      </div>
                      <div>
                        <div className="text-xs opacity-20">EXPIRES</div>
                        <div>29/08</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 8 empty divs needed for the 3D effect */}
                <div></div>
                <div></div>
                <div></div>
                <div></div>
                <div></div>
                <div></div>
                <div></div>
                <div></div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
