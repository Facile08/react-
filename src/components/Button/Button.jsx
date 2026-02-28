import React from "react";

export const Button = (props) => {
  const { 
    size = "middle", 
    color = "primary", 
    title, 
    onClick, 
    disabled = false,
    children 
  } = props;

  const baseClass = "flex items-center rounded-2 h-[40px] w-[max-content] px-4 py-2 cursor-pointer transition-all duration-200";
  
  const disabledClass = disabled ? "opacity-50 cursor-not-allowed pointer-events-none" : "cursor-pointer";

  const classes = {
    colors: {
      primary: {
        button: "bg-amber-700 hover:bg-amber-600 active:bg-amber-800",
        text: "text-white",
      },
      secondary: {
        button: "bg-red-500 hover:bg-red-400 active:bg-red-600",
        text: "text-white",
      },
    },
    sizes: {
      small: "rounded-[100px] text-sm h-8 px-3",
      middle: "rounded-[14px] text-base h-10 px-4",
      large: "rounded-[16px] text-base min-h-[56px] h-12 px-6",
    },
  };

  return (
    <button
      className={`${baseClass} ${classes.sizes[size]} ${classes.colors[color].button} ${disabledClass}`}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
    >
      {children && <span className="mr-2">{children}</span>}
      <span className={classes.colors[color].text}>{title}</span>
    </button>
  );
};