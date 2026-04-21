import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline";
}

export function Button({ className, variant = "default", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex h-10 items-center justify-center rounded-md px-4 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50",
        variant === "default" && "bg-[var(--theme-color)] text-white hover:bg-[var(--theme-hover)]",
        variant === "outline" && "border border-zinc-300 bg-white hover:bg-zinc-100",
        className,
      )}
      {...props}
    />
  );
}
