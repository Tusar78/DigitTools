import React, { useState } from "react";
import { bannerImg, promoVideo, ringImg } from "../../assets/Images";
import { Play } from "lucide-react";
import Button from "../Button/Button";

const Hero = () => {
  const [isOpen, setIsOpen] = useState(false);
  const handleIsOpen = () => {
    document.getElementById("my_modal_3").showModal();
    setIsOpen(true);
  };
  return (
    <section className="section-hero py-20">
      <div className="global-padding">
        <div className="container-regular">
          <div className="flex flex-col md:flex-row justify-between gap-10 md:6 items-center">
            <div className="w-full max-w-[640px] flex flex-col gap-8">
              <div className="flex flex-col gap-4 items-start">
                <div className="bg-dglLight px-4 py-2 rounded-full flex items-center gap-1">
                  <img
                    className="w-3 h-3 status status-xs animate-ping"
                    src={ringImg}
                    alt="Ring Icon"
                  />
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
                <Button size="medium" textColor='text-white' bgColor='bg-[image:var(--gradient-primary)]' >Explore Products</Button>
                <a
                  href="#"
                  className="p-[1px] bg-[image:var(--gradient-primary)] rounded-full overflow-hidden"
                >
                  <button
                    className="py-[14px] px-[15px] bg-white rounded-full overflow-hidden flex items-center gap-2.5 cursor-pointer"
                    onClick={handleIsOpen}
                  >
                    <Play
                      strokeWidth={1.75}
                      className="w-5 h-5 bg-[image:var(--gradient-primary)] bg-clip-text"
                    />
                    <span className="bg-[image:var(--gradient-primary)] bg-clip-text text-transparent">
                      Watch Demo
                    </span>
                  </button>
                  <dialog id="my_modal_3" className="modal">
                    <div className="modal-box">
                      <form method="dialog">
                        {/* if there is a button in form, it will close the modal */}
                        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
                          ✕
                        </button>
                      </form>
                      <p className="py-4">
                        {isOpen && (
                          <video
                            src={promoVideo}
                            controls
                            autoPlay={isOpen}
                            className="w-full aspect-video"
                          />
                        )}
                      </p>
                    </div>
                  </dialog>
                </a>
              </div>
            </div>
            <div>
              <div className="hover-3d">
                {/* content */}
                <figure className="w-full max-w-[500px] max-h-[590px] rounded-2xl">
                  <img src={bannerImg} alt="Hero Img" />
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
