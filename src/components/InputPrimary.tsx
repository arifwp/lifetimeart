import clsx from "clsx";
import React from "react";

interface Props extends React.HtmlHTMLAttributes<HTMLInputElement> {
  placeholder: string;
  className?: string;
}

export const InputPrimary = ({ placeholder, className, ...rest }: Props) => {
  return (
    <input
      className={clsx("input-primary", className)}
      placeholder={placeholder}
      {...rest}
    />
  );
};
