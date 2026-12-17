import { Container } from "@/components/ui/Container";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SITE_CONFIG } from "@/constants/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-8">
      <Container className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <BrandLogo variant="auto" />
        <p className="text-sm text-muted-foreground">
          &copy; 2026 {SITE_CONFIG.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
