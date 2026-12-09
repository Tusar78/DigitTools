import React, { useEffect, useState } from "react";
import { bannerImg, promoVideo, ringImg } from "../../assets/Images";
import { Play, X, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import Button from "../Button/Button";

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Close video modal on Escape key & lock background scroll while open
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };

    if (isModalOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen]);

  const scrollToProducts = () => {
    const target = document.querySelector("#products");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <section
        id="top"
        className="section-hero relative overflow-hidden bg-white py-12 md:py-20 lg:py-24"
      >
        {/* Subtle Ambient Background Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[420px] h-[420px] rounded-full bg-[image:var(--gradient-primary-10)] blur-3xl opacity-80"
        />

        <div className="global-padding">
          <div className="container-regular">
            <div className="flex flex-col lg:flex-row justify-between items-center gap-12 lg:gap-10">
              {/* Left Column: Value Proposition & CTAs */}
              <div className="w-full max-w-[630px] flex flex-col items-center text-center lg:items-start lg:text-left gap-7">
                {/* Top Announcement Pill */}
                <div className="inline-flex items-center gap-2.5 bg-dglLight/70 border border-dglLight px-4 py-2 rounded-full">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-dglSecondary opacity-75" />
                    <img
                      className="relative w-2.5 h-2.5"
                      src={ringImg}
                      alt="Live indicator"
                    />
                  </span>
                  <span className="text-xs sm:text-sm font-semibold bg-[image:var(--gradient-primary)] bg-clip-text text-transparent">
                    New: AI-Powered Tools Available
                  </span>
                </div>

                {/* Main Headline & Subcopy */}
                <div className="flex flex-col gap-4">
                  <h1 className="text-h1 font-extrabold text-dglPrimary tracking-tight">
                    Supercharge Your{" "}
                    <span className="bg-[image:var(--gradient-primary)] bg-clip-text text-transparent">
                      Digital Workflow
                    </span>
                  </h1>
                  <p className="text-large max-w-[560px] text-dglTertiary">
                    Access premium AI tools, design assets, templates, and
                    productivity software—all in one place. Start creating
                    faster today.
                  </p>
                </div>

                {/* Primary & Secondary Action Buttons */}
                <div className="w-full sm:w-auto flex flex-col sm:flex-row items-center gap-4">
                  <Button
                    width="w-full sm:w-auto"
                    size="medium"
                    textColor="text-white"
                    bgColor="bg-[image:var(--gradient-primary)]"
                    className="font-semibold shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
                    onClick={scrollToProducts}
                  >
                    <span>Explore Products</span>
                  </Button>

                  {/* Gradient-Border Watch Demo Button */}
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="w-full sm:w-auto p-[1px] bg-[image:var(--gradient-primary)] rounded-full group cursor-pointer transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <span className="py-3 px-6 bg-white group-hover:bg-dglSectionBG rounded-full flex items-center justify-center gap-2.5 transition-colors">
                      <span className="w-6 h-6 rounded-full bg-[image:var(--gradient-primary-10)] flex items-center justify-center">
                        <Play className="w-3.5 h-3.5 text-dglSecondary fill-dglSecondary ml-0.5" />
                      </span>
                      <span className="font-semibold text-regular bg-[image:var(--gradient-primary)] bg-clip-text text-transparent">
                        Watch Demo
                      </span>
                    </span>
                  </button>
                </div>

                {/* Micro-Trust Bar */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 pt-2 text-xs sm:text-sm text-dglTertiary font-medium">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-dglSecondary shrink-0" />
                    <span>Instant Digital Download</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-dglSecondary shrink-0" />
                    <span>Commercial License Included</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive 3D Hero Visual */}
              <div className="w-full max-w-[460px] lg:max-w-[500px] relative">
                <div className="hover-3d">
                  <figure className="w-full rounded-2xl overflow-hidden border border-dglBorder shadow-xl bg-dglSectionBG">
                    <img
                      src={bannerImg}
                      alt="DigiTools AI Workflow Preview"
                      className="w-full h-auto max-h-[560px] object-cover"
                    />
                  </figure>
                  {/* 8 empty divs required for DaisyUI hover-3d effect */}
                  <div></div>
                  <div></div>
                  <div></div>
                  <div></div>
                  <div></div>
                  <div></div>
                  <div></div>
                  <div></div>
                </div>

                {/* Floating Glassmorphic Badge */}
                <div className="hidden sm:flex items-center gap-3 bg-white/95 backdrop-blur-md border border-dglBorder rounded-2xl px-4 py-3 shadow-lg absolute -bottom-5 -left-6 z-10">
                  <div className="w-10 h-10 rounded-xl bg-[image:var(--gradient-primary)] text-white flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-dglPrimary">
                      200+ Ready Assets
                    </p>
                    <p className="text-[11px] text-dglTertiary">
                      Updated weekly for creators
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Cinema Video Demo Modal */}
      {isModalOpen && (
        <div
          onClick={() => setIsModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Product Demo Video"
          className="fixed inset-0 z-50 bg-dglPrimary/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-dglPrimary border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-dglPrimary border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-dglSecondary animate-pulse" />
                <span className="text-xs sm:text-sm font-semibold text-white">
                  DigiTools — 60-Second Workflow Walkthrough
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close video modal"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 16:9 Responsive Video Player */}
            <div className="relative w-full aspect-video bg-black">
              <video
                src={promoVideo}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              />
            </div>

            {/* Modal Bottom Action Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-3.5 bg-white">
              <p className="text-xs sm:text-sm text-dglTertiary">
                Ready to speed up your workflow? Browse our full toolkit.
              </p>
              <Button
                size="py-2 px-5"
                textColor="text-white"
                bgColor="bg-[image:var(--gradient-primary)]"
                className="text-xs sm:text-sm font-semibold shrink-0"
                onClick={() => {
                  setIsModalOpen(false);
                  scrollToProducts();
                }}
              >
                Explore Products
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Hero;