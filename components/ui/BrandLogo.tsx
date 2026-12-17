import Image from "next/image";
import { cn } from "@/lib/utils";

export type BrandLogoVariant = "auto" | "dark" | "blue" | "light" | "icon";

interface BrandLogoProps {
  variant?: BrandLogoVariant;
  className?: string;
  priority?: boolean;
}

const variantSources: Record<Exclude<BrandLogoVariant, "auto">, string> = {
  dark: "/images/brand/logo-dark.png",
  blue: "/images/brand/logo-blue.png",
  light: "/images/brand/logo-light.png",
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
        width={40}
        height={40}
        priority={priority}
        className={cn("h-10 w-10 rounded-lg object-cover", className)}
      />
    );
  }

  if (variant === "auto") {
    return (
      <span className={cn("inline-flex items-center", className)}>
        <Image
          src={variantSources.light}
          alt="Codex Universe"
          width={160}
          height={44}
          priority={priority}
          className="h-10 w-auto object-contain dark:hidden"
        />
        <Image
          src={variantSources.dark}
          alt="Codex Universe"
          width={160}
          height={44}
          priority={priority}
          className="hidden h-10 w-auto object-contain dark:block"
        />
      </span>
    );
  }

  return (
    <Image
      src={variantSources[variant]}
      alt="Codex Universe"
      width={160}
      height={44}
      priority={priority}
      className={cn("h-10 w-auto object-contain", className)}
    />
  );
}
