import { Check } from "lucide-react";
import React from "react";
import Button from "../Button/Button";

const PricingCard = ({ plan }) => {
  const {
    name,
    subtitle,
    price,
    period,
    badge,
    isPopular,
    buttonText,
    features,
  } = plan;

  return (
    <div
      className={`${isPopular ? "bg-[image:var(--gradient-primary)]" : "bg-[#F9FAFC]"} border border-dglBorder rounded-2xl p-6 flex flex-col justify-between gap-6`}
    >
      <div className={`flex flex-col gap-6 relative`}>
        {isPopular ? (
          <span
            className={`absolute -top-6 left-1/2 -translate-1/2 inline-block font-medium text-[#BB4D00] bg-[#FEF3C6] px-3 py-1.5 rounded-full`}
          >
            Most Popular
          </span>
        ) : (
          ""
        )}
        <div className="flex flex-col gap-2">
          <h3
            className={`text-h5 font-bold ${isPopular ? "text-white" : "text-dglPrimary"}`}
          >
            {name}
          </h3>
          <p
            className={`text-regular ${isPopular ? "text-white/80" : "text-dglTertiary"}`}
          >
            {subtitle}
          </p>
        </div>
        <div>
          <p>
            <span
              className={`text-h4 font-bold ${isPopular ? "text-white" : "text-dglPrimary"}`}
            >
              ${price}
            </span>
            <span
              className={`text-h6 font-regular ${isPopular ? "text-white" : "text-dglTertiary"}`}
            >
              /{period}
            </span>
          </p>
        </div>
        <div className="flex flex-col gap-2">
          {features.map((feature, ind) => (
            <div
              key={ind}
              className={`text-regular ${isPopular ? "text-white" : "text-dglTertiary"} flex items-center gap-2`}
            >
              <Check className="text-success w-5 h-5" strokeWidth={2} />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <Button
          bgColor={`${isPopular ? "bg-white" : "bg-[image:var(--gradient-primary)]"}`}
          textColor={`${isPopular ? "bg-[image:var(--gradient-primary)] bg-clip-text text-transparent" : "text-white"}`}
          size="medium"
          width="full"
        >
          {buttonText}
        </Button>
      </div>
    </div>
  );
};

export default PricingCard;
