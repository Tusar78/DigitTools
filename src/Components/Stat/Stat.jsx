import React from "react";
import FancyStat from "../FancyStat/FancyStat";

const Stat = () => {
  return (
    <section className="bg-[image:var(--gradient-primary)]">
      <div className="global-padding">
        <div className="container-regular">
          <div className="py-8 sm:py-10 md:py-[60px] grid grid-cols-2 gap-y-10 sm:flex sm:flex-row justify-between">
            <div className="flex flex-col justify-between gap-3 border-r border-r-white/40 w-full text-center">
              <FancyStat className='text-h2 font-black text-white' value={50} suffix="K+" />
              <span className="text-h5 text-white/80 font-medium">Active Users</span>
            </div>
            <div className="flex flex-col justify-between gap-3 sm:border-r sm:border-r-white/40 w-full text-center">
              <FancyStat className='text-h2 font-black text-white' value={250} suffix="+" />
              <span className="text-h5 text-white/80 font-medium">Premium Tools</span>
            </div>
            <div className="flex flex-col justify-between w-full text-center col-span-2">
              <FancyStat className='text-h2 font-black text-white' value={4.9} suffix="" />
              <span className="text-h5 text-white/80 font-medium">Rating</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stat;
