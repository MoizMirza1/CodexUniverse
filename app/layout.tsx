import type { Metadata } from "next";
import { clashDisplay } from "@/app/fonts";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { WhatsAppChatWidget } from "@/components/ui/WhatsAppChatWidget";
import { SITE_CONFIG } from "@/constants/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${clashDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans overflow-x-clip">
        <Navbar />
        <main className="flex-1 overflow-x-clip">{children}</main>
        <Footer />
        <ScrollToTop />
        <WhatsAppChatWidget />
      </body>
    </html>
  );
}
