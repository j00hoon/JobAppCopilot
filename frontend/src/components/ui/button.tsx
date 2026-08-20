import type { ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "destructive" | "ghost";
};

export function Button({
  className,
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  const variantClasses = {
    primary:
      "bg-slate-950 text-white hover:bg-slate-800 disabled:bg-slate-300",
    secondary:
      "bg-slate-100 text-slate-900 hover:bg-slate-200 disabled:bg-slate-100",
    destructive:
      "bg-red-600 text-white hover:bg-red-500 disabled:bg-red-300",
    ghost:
      "bg-transparent text-slate-700 hover:bg-slate-100 disabled:text-slate-300",
  };

  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed",
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  );
}
