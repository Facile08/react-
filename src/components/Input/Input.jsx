import React from "react";

export const Input = (props) => {
  const {
    type = "text",
    placeholder = "",
    value = "",
    onChange,
    label,
    error,
    disabled = false,
    required = false,
    name,
    id
  } = props;

  const baseClass = "w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all duration-200";
  
  const stateClasses = disabled 
    ? "bg-gray-100 cursor-not-allowed opacity-60" 
    : error 
      ? "border-red-500 focus:ring-red-200 focus:border-red-500" 
      : "border-gray-300 focus:ring-blue-200 focus:border-blue-500";

  return (
    <div className="mb-4">
      {label && (
        <label 
          htmlFor={id || name} 
          className="block mb-2 text-sm font-medium text-gray-700"
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <input
        type={type}
        id={id || name}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required={required}
        className={`${baseClass} ${stateClasses}`}
      />
      {error && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
};