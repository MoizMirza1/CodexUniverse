import Image from "next/image";
import { cn } from "@/lib/utils";

export type BrandLogoVariant = "auto" | "dark" | "blue" | "light" | "icon";

interface BrandLogoProps {
  variant?: BrandLogoVariant;
  className?: string;
  priority?: boolean;
}

const variantSources: Record<Exclude<BrandLogoVariant, "auto">, string> = {
  dark: "/images/brand/codex-dark.svg",
  blue: "/images/brand/codex-white.svg",
  light: "/images/brand/codex-light.svg",
  icon: "/images/brand/logo-icon.png",
};

export function BrandLogo({
  variant = "auto",
  className,
  priority = false,
}: BrandLogoProps) {
  if (variant === "icon") {
    return (
      <Image
        src={variantSources.icon}
        alt="Codex Universe Icon"
        width={48}
        height={48}
        sizes="48px"
        priority={priority}
        className={cn(
          "h-10 w-10 sm:h-12 sm:w-12 rounded-lg object-cover",
          className
        )}
      />
    );
  }

  if (variant === "auto") {
    return (
      <span className={cn("inline-flex items-center", className)}>
        <Image
          src={variantSources.light}
          alt="Codex Universe"
          width={287}
          height={87}
          priority={priority}
          unoptimized
          className="h-9 w-auto object-contain sm:h-10 lg:h-12 dark:hidden"
        />
        <Image
          src={variantSources.dark}
          alt="Codex Universe"
          width={287}
          height={87}
          priority={priority}
          unoptimized
          className="hidden h-9 w-auto object-contain sm:h-10 lg:h-12 dark:block"
        />
      </span>
    );
  }

  return (
    <Image
      src={variantSources[variant]}
      alt="Codex Universe"
      width={287}
      height={87}
      priority={priority}
      unoptimized
      className={cn("h-9 w-auto object-contain sm:h-10 lg:h-12", className)}
    />
  );
}
