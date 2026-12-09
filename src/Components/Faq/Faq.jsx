import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqData = [
  {
    id: 1,
    question: "How do I access my digital tools after purchase?",
    answer:
      "Immediately after checkout, you get instant access to download your templates, source files, and license keys directly from your dashboard—plus a backup link sent to your email.",
  },
  {
    id: 2,
    question: "Are the templates compatible with Figma, Notion, and VS Code?",
    answer:
      "Yes. Every pack clearly lists its included formats—ranging from PDF, DOCX, and LaTeX files to Figma design tokens and ready-to-use React/Tailwind code blocks.",
  },
  {
    id: 3,
    question: "Can I upgrade from a one-time kit to an annual plan later?",
    answer:
      "Absolutely. You can upgrade to the Pro Career Builder or All-Access Career Club anytime and we will automatically credit your previous one-time purchase toward the annual plan.",
  },
  {
    id: 4,
    question: "Do you offer a refund if a tool doesn't fit my workflow?",
    answer:
      "Yes, we offer a 14-day no-questions-asked money-back guarantee on all subscriptions and digital kits if you aren't satisfied with the quality.",
  },
  {
    id: 5,
    question: "Can I use these assets for client or commercial projects?",
    answer:
      "All individual packs include a standard commercial license for personal and client work. If you manage multiple team members or client seats, our Agency & Coach License covers up to 50 profiles.",
  },
];

const Faq = () => {
  // First question starts open (id: 1); clicking an open item closes it (null)
  const [openId, setOpenId] = useState(1);

  const toggleFaq = (id) => {
    setOpenId((prevId) => (prevId === id ? null : id));
  };

  return (
    <section id="faq" className="section-faq py-16 md:py-24 bg-white">
      <div className="global-padding">
        <div className="container-regular">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-purple-50 text-[#7C3AED] border border-purple-100 mb-4">
              FAQ
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-dglPrimary mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-dglTertiary text-sm md:text-base">
              Everything you need to know about our digital tools, licensing,
              and instant downloads.
            </p>
          </div>

          {/* Accordion List */}
          <div className="max-w-3xl mx-auto flex flex-col gap-4">
            {faqData.map((item) => {
              const isOpen = openId === item.id;

              return (
                <div
                  key={item.id}
                  className={`border rounded-2xl transition-all duration-300 ${
                    isOpen
                      ? "border-[#7C3AED]/40 bg-purple-50/20 shadow-sm"
                      : "border-dglBorder bg-white hover:border-gray-300"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(item.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                  >
                    <span className="text-base sm:text-lg font-bold text-dglPrimary">
                      {item.question}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen
                          ? "bg-[#7C3AED] text-white rotate-180"
                          : "bg-gray-100 text-dglPrimary"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>

                  {/* Smooth Expand/Collapse Wrapper */}
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0 text-sm sm:text-base text-dglTertiary leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;