import React from "react";
import PricingCard from "./PricingCard";


const pricingPlans = [
  {
    id: 1,
    name: "Starter",
    subtitle: "Best for beginners",
    price: 0,
    period: "Month",
    badge: null,
    isPopular: false,
    buttonText: "Get Started Free",
    features: [
      "Access to basic tools",
      "5 templates per month",
      "Community support",
      "Up to 3 projects",
    ],
  },
  {
    id: 2,
    name: "Pro",
    subtitle: "Best for professionals",
    price: 29,
    period: "Month",
    badge: "Most Popular",
    isPopular: true,
    buttonText: "Start Pro Trial",
    features: [
      "Access to all premium tools",
      "Unlimited templates",
      "Priority support",
      "Unlimited projects",
      "Cloud sync",
      "Advanced analytics",
    ],
  },
  {
    id: 3,
    name: "Enterprise",
    subtitle: "Best for teams & agencies",
    price: 99,
    period: "Month",
    badge: null,
    isPopular: false,
    buttonText: "Contact Sales",
    features: [
      "Everything in Pro",
      "Custom brand templates",
      "Dedicated account manager",
      "Unlimited team members",
      "SSO & advanced security",
      "Custom API integrations",
    ],
  },
];


const Pricing = () => {
  return (
    <section id="pricing" className="pricing py-[120px]">
      <div className="global-padding">
        <div className="container-regular">
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-4 items-center">
              <h2 className="text-h3 text-dglPrimary font-black">
                Simple, Transparent Pricing
              </h2>
              <p className="text-regular text-dglTertiary">Choose the plan that fits your needs. Upgrade or downgrade anytime.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-[30px]">
                {
                    pricingPlans.map(plan => <PricingCard key={plan.id} plan={plan} />)
                }
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
