import * as React from "react";
import { twMerge } from "tailwind-merge";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={twMerge(
          "flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-base placeholder:text-black focus:outline-none focus:ring-2 focus:ring-slate-700",
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";


