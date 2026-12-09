import React from "react";
import { packageImg, rocketImg, userImg } from "../assets/Images";
import StepCard from "./StepCard";

const Step = () => {
  return (
    <section id="steps" className="step bg-dglSectionBG">
      <div className="global-padding">
        <div className="container-regular">
          <div className="flex flex-col gap-10 py-[120px]">
            <div className="flex flex-col items-center gap-4">
              <h2 className="text-h3 text-dglPrimary font-black">
                Get Started in 3 Steps
              </h2>
              <p className="text-regular text-dglTertiary">
                Start using premium digital tools in minutes, not hours.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 md:flex gap-[30px]">
              <StepCard
                step="01"
                icon={userImg}
                title="Create Account"
                description="Sign up for free in seconds. No credit card required to get started."
              />
              <StepCard
                step="02"
                icon={packageImg}
                title="Choose Products"
                description="Browse our catalog and select the tools that fit your needs."
              />
              <StepCard
                step="03"
                icon={rocketImg}
                title="Start Creating"
                description="Download and start using your premium tools immediately."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Step;
