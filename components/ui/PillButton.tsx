"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type PillVariant = "white" | "blue" | "outline-dark" | "outline-light";
type PillSize = "sm" | "md";

interface PillButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: PillVariant;
  size?: PillSize;
  showArrow?: boolean;
  className?: string;
}

export function PillButton({
  children,
  href,
  onClick,
  variant = "white",
  size = "md",
  showArrow = true,
  className,
}: PillButtonProps) {
  const isSolid = variant === "white" || variant === "blue";
  const hasArrow = showArrow && isSolid;

  const baseClasses = cn(
    "group inline-flex items-center justify-center gap-3 rounded-full font-medium transition-all duration-300 cursor-pointer select-none",
    size === "sm"
      ? hasArrow
        ? "pl-4 pr-1.5 py-1.5 text-xs"
        : "px-4 py-2 text-xs"
      : hasArrow
        ? "pl-5 pr-1.5 py-1.5 text-sm"
        : "px-5 py-2.5 text-sm",
    variant === "white" &&
      "bg-brand-white text-brand-black hover:bg-brand-white/95 shadow-[0_0_24px_rgba(255,255,255,0.12)]",
    variant === "blue" &&
      "bg-brand-blue text-brand-white hover:bg-brand-blue/90 shadow-[0_0_28px_rgba(22,119,255,0.35)]",
    variant === "outline-dark" &&
      "border border-white/20 bg-white/[0.03] text-brand-white hover:border-white/40 hover:bg-white/[0.08]",
    variant === "outline-light" &&
      "border border-brand-black/20 bg-transparent text-brand-black hover:border-brand-black/50 hover:bg-brand-black/5",
    className
  );

  const arrowBadge = hasArrow ? (
    <span
      className={cn(
        "flex items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
        size === "sm" ? "h-6 w-6" : "h-7 w-7",
        variant === "white" && "bg-brand-blue text-brand-white",
        variant === "blue" && "bg-brand-white text-brand-blue"
      )}
    >
      <ArrowUpRight className={size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"} />
    </span>
  ) : null;

  if (href) {
    return (
      <Link href={href} className={baseClasses}>
        <span>{children}</span>
        {arrowBadge}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={baseClasses}>
      <span>{children}</span>
      {arrowBadge}
    </button>
  );
}
