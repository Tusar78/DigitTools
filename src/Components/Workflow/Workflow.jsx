import React from "react";
import Button from "../Button/Button";

const Workflow = () => {
  return (
    <section className="py-[120px] bg-[image:var(--gradient-primary)]">
      <div className="global-padding">
        <div className="container-regular">
          <div className="flex flex-col items-center gap-10">
            <div className="max-w-[734px] flex flex-col items-center text-center gap-4">
              <h2 className="text-h4 text-white font-black">Ready to Transform Your Workflow?</h2>
              <p className="max-w-[600px] text-white/90">
                Join thousands of professionals who are already using Digitools to work smarter. Start your free trial today.
              </p>
            </div>
            <div className="flex flex-col gap-4 items-center">
              <div className="flex gap-4 flex-wrap text-center">
                <Button
                  size="medium"
                  bgColor="bg-white"
                  textColor="bg-[image:var(--gradient-primary)] bg-clip-text text-transparent"
                >
                  Explore Products
                </Button>
                <button className="px-[35px] py-[15px] border border-white rounded-full text-white cursor-pointer">View Pricing</button>
              </div>
              <p className="text-regular text-white/80 text-center">14-day free trial • No credit card required • Cancel anytime</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Workflow;
