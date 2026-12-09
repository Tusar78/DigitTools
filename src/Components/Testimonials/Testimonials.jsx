import React from "react";
import { Star, Quote } from "lucide-react";

const testimonialsData = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Product Designer at LinearFlow",
    avatar: "SJ",
    rating: 5,
    quote:
      "DigiTools completely transformed how our design team ships client deliverables. The templates saved us at least 15 hours in our very first week.",
  },
  {
    id: 2,
    name: "Marcus Vance",
    role: "Senior Frontend Engineer",
    avatar: "MV",
    rating: 5,
    quote:
      "Clean structure, zero bloat, and instant export options. I landed two senior interviews within a month using the Tech & Developer Pack.",
  },
  {
    id: 3,
    name: "Ayesha Rahman",
    role: "Founder, Studio Craft",
    avatar: "AR",
    rating: 5,
    quote:
      "Having AI scoring, cover letters, and portfolio assets in one place makes my entire freelance workflow effortless. Worth every single penny.",
  },
];

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="section-testimonials py-16 md:py-24 bg-[#F9FAFB]/70 border-y border-dglBorder"
    >
      <div className="global-padding">
        <div className="container-regular">
          <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
           
            <h2 className="text-3xl md:text-4xl font-bold text-dglPrimary mb-4">
              Loved By Creators & Professionals
            </h2>
            <p className="text-dglTertiary text-sm md:text-base">
              See how thousands of designers, developers, and founders accelerate
              their daily workflow with DigiTools.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {testimonialsData.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-dglBorder rounded-2xl p-6 md:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-1">
                      {[...Array(item.rating)].map((_, index) => (
                        <Star
                          key={index}
                          className="w-4 h-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <div className="w-9 h-9 rounded-full bg-purple-50 flex items-center justify-center">
                      <Quote className="w-4 h-4 text-[#7C3AED]" />
                    </div>
                  </div>

                  <p className="text-dglPrimary/80 text-sm md:text-base leading-relaxed mb-8">
                    "{item.quote}"
                  </p>
                </div>

                <div className="flex items-center gap-3.5 pt-5 border-t border-dglBorder">
                  <div className="w-11 h-11 rounded-full bg-[image:var(--gradient-primary)] text-white font-bold text-sm flex items-center justify-center shrink-0">
                    {item.avatar}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-dglPrimary">
                      {item.name}
                    </h4>
                    <p className="text-xs text-dglTertiary mt-0.5">
                      {item.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;