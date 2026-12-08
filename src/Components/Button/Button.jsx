import React, { Children } from "react";

const Button = ({ children, size }) => {
  console.log(size);

  return size === "medium" ? (
    <button className="bg-[image:var(--gradient-primary)] rounded-full text-white font-semibold py-[14px] px-[15px] cursor-pointer">
      {children}
    </button>
  ) : (
    <button className="bg-[image:var(--gradient-primary)] rounded-full text-white font-semibold py-[12.5px] px-4 cursor-pointer">
      {children}
    </button>
  );
};

export default Button;
