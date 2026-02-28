import React from "react";

export const Text = (props) => {
  const {
    children,
    as = "p",
    size = "base",
    weight = "normal",
    color = "gray-800",
    align = "left",
    className = ""
  } = props;

  const sizeClasses = {
    xs: "text-xs",
    sm: "text-sm",
    base: "text-base",
    lg: "text-lg",
    xl: "text-xl",
    "2xl": "text-2xl",
    "3xl": "text-3xl"
  };

  const weightClasses = {
    thin: "font-thin",
    light: "font-light",
    normal: "font-normal",
    medium: "font-medium",
    semibold: "font-semibold",
    bold: "font-bold"
  };

  const alignClasses = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
    justify: "text-justify"
  };

  const colorClass = `text-${color}`;

  const Tag = as;

  return (
    <Tag className={`${sizeClasses[size]} ${weightClasses[weight]} ${alignClasses[align]} ${colorClass} ${className}`}>
      {children}
    </Tag>
  );
};