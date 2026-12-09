const Button = ({ children, size, width, textColor, bgColor, ...rest }) => {
  return size === "medium" ? (
    <button
      {...rest}
      className={`${bgColor} rounded-full font-semibold py-[14px] px-[15px] cursor-pointer ${width === "full" ? "w-full" : ""} `}
    >
      <span className={`${textColor}`}>{children}</span>
    </button>
  ) : (
    <button
      {...rest}
      className={`${bgColor}  rounded-full font-semibold py-[12.5px] px-4 cursor-pointer`}
    >
      <span className={`${textColor}`}>{children}</span>
    </button>
  );
};

export default Button;
