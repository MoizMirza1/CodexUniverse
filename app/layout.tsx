import type { Metadata } from "next";
import { clashDisplay } from "@/app/fonts";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { WhatsAppChatWidget } from "@/components/ui/WhatsAppChatWidget";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/constants/site";
import "./globals.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://codexuniverse.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "Codex Universe",
    "Digital Agency",
    "Next.js Development",
    "MERN Stack Development",
    "Mobile App Development",
    "Figma UI/UX Design",
    "AI Workflow Automation",
    "Software Studio",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    images: [
      {
        url: "/images/brand/logo-icon.png",
        width: 1024,
        height: 1024,
        alt: SITE_CONFIG.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    images: ["/images/brand/logo-icon.png"],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_CONFIG.name,
  url: SITE_URL,
  logo: `${SITE_URL}/images/brand/logo-icon.png`,
  description: SITE_CONFIG.description,
  sameAs: SOCIAL_LINKS.map((item) => item.href),
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+92-330-1270144",
    contactType: "customer service",
  },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <Navbar />
        <main className="flex-1 overflow-x-clip">{children}</main>
        <Footer />
        <ScrollToTop />
        <WhatsAppChatWidget />
      </body>
    </html>
  );
}
