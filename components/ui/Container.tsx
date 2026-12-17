import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: "default" | "narrow" | "wide" | "full";
}

const sizeClasses: Record<NonNullable<ContainerProps["size"]>, string> = {
  narrow: "max-w-5xl",
  default: "max-w-[1600px]",
  wide: "max-w-[1760px]",
  full: "max-w-none",
};

export function Container({
  className,
  size = "default",
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20",
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
