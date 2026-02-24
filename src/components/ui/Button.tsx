import * as React from "react";
import { cn } from "@/src/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "danger";
  size?: "default" | "sm" | "lg" | "icon";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-[#00F9FF]/10 text-[#00F9FF] hover:bg-[#00F9FF]/20 border border-[#00F9FF]/50 hover:border-[#00F9FF] hover:shadow-[0_0_15px_rgba(0,249,255,0.5)]":
              variant === "default",
            "border border-[#9D00FF]/50 bg-transparent hover:bg-[#9D00FF]/10 text-[#9D00FF] hover:border-[#9D00FF] hover:shadow-[0_0_15px_rgba(157,0,255,0.5)]":
              variant === "outline",
            "hover:bg-white/10 hover:text-white text-gray-300": variant === "ghost",
            "bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/50 hover:border-red-500 hover:shadow-[0_0_15px_rgba(239,68,68,0.5)]":
              variant === "danger",
            "h-10 px-4 py-2": size === "default",
            "h-9 rounded-md px-3": size === "sm",
            "h-11 rounded-md px-8": size === "lg",
            "h-10 w-10": size === "icon",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
