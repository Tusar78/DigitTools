import React from "react";
import Button from "../Button/Button";

import {
  FileText,
  Briefcase,
  Award,
  Code,
  Palette,
  Users,
  Mail,
  Sparkles,
  Mic,
} from "lucide-react";

const iconMap = {
  "file-text": FileText,
  briefcase: Briefcase,
  award: Award,
  code: Code,
  palette: Palette,
  users: Users,
  mail: Mail,
  sparkles: Sparkles,
  mic: Mic,
};

const Product = ({ product, handleCarts }) => {
  const { id, name, description, price, period, tag, tagType, features, icon } =
    product;

    const Icon = iconMap[icon] || Sparkles;

  // Tag badge color mapping based on image
  const tagStyles = {
    "best-seller": "bg-[#FEF3C7] text-[#D97706]",
    popular: "bg-[#EDE9FE] text-[#7C3AED]",
    new: "bg-[#DCFCE7] text-[#16A34A]",
  };

  return (
    <div className="relative flex flex-col justify-between bg-white border border-dglBorder rounded-2xl p-6 transition-shadow hover:shadow-md">
      {/* Top Row: Icon & Tag Badge */}
      <div>
        <div className="flex items-start justify-between mb-6">
          <div className="w-12 h-12 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center p-2.5">
            <Icon className="w-6 h-6 text-[#7C3AED]" />
          </div>

          {tag && (
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                tagStyles[tagType] || "bg-gray-100 text-gray-600"
              }`}
            >
              {tag}
            </span>
          )}
        </div>

        {/* Title & Description */}
        <h3 className="text-h5 font-bold text-dglPrimary mb-2">{name}</h3>
        <p className="text-sm text-dglTertiary leading-relaxed mb-6 line-clamp-2">
          {description}
        </p>

        {/* Price & Period */}
        <div className="flex items-baseline gap-0.5 mb-6">
          <span className="text-3xl font-extrabold text-dglPrimary">
            ${price}
          </span>
          <span className="text-sm text-dglTertiary font-medium">
            /{period}
          </span>
        </div>

        {/* Features List with Green Checkmarks */}
        <ul className="flex flex-col gap-3 mb-8">
          {features?.map((feature, index) => (
            <li
              key={index}
              className="flex items-center gap-2.5 text-sm text-dglTertiary"
            >
              <svg
                className="w-4 h-4 text-[#16A34A] shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom Action Button */}
      <Button
        width="w-full"
        size="py-3 px-6"
        bgColor="bg-[image:var(--gradient-primary)]"
        textColor="text-white"
        onClick={() => handleCarts(id)}
      >
        Buy Now
      </Button>
    </div>
  );
};

export default Product;
