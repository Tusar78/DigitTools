import React from "react";

const StepCard = ({step, icon, title, description}) => {
  return (
    <div className="relative flex flex-col gap-4 border-2 border-dglBorder rounded-2xl py-10 px-4 sm:p-6 items-center sm:h-[380px] justify-center text-center">
      <span className="absolute top-5 right-5 w-10 h-10 bg-[image:var(--gradient-primary)] text-white text-[14px] flex items-center justify-center rounded-full font-bold">
        {step}
      </span>

      <div className="sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-[100px] lg:h-[100px] p-5 bg-[image:var(--gradient-primary-10)] rounded-full">
        <img className="w-full h-full" src={icon} alt="Step Card Icon" />
      </div>
      <h3 className="text-h5 font-bold text-dglPrimary">{title}</h3>
      <span className="text-regular text-dglTertiary">
        {description}
      </span>
    </div>
  );
};

export default StepCard;
