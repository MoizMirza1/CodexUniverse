import type { Metadata } from "next";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/sections/ContactForm";
import { SOCIAL_LINKS, WHATSAPP_CONFIG } from "@/constants/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Start your next web app, mobile application, Figma UI/UX design, or AI automation project with Codex Universe.",
};

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_CONFIG.phoneNumber.replace(/\D/g, "")}`;

  return (
    <section className="relative overflow-x-clip bg-brand-black pb-24 pt-32 sm:pt-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[460px] w-[460px] rounded-full bg-brand-blue/20 blur-[110px]"
      />

      <Container className="relative z-10">
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full border border-brand-blue/40 bg-brand-blue/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-blue">
            Start a Project
          </span>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Let&apos;s Turn Your Idea Into Reality.
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-white/75 sm:text-lg">
            Share a few details about your project and our team at Codex
            Universe will get back to you within minutes on WhatsApp or email.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ContactForm />
          </div>

          <div className="space-y-5 lg:col-span-4">
            {/* Direct WhatsApp Card */}
            <div className="rounded-3xl border border-white/10 bg-[#151513] p-6 sm:p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-blue/20 text-brand-blue">
                <MessageCircle className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-white">
                Direct WhatsApp
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                Prefer a quick chat? Message our Meta Business Suite WhatsApp
                desk directly.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:underline"
              >
                <Phone className="h-4 w-4" />
                <span>+92 330 1270144</span>
              </a>
            </div>

            {/* Social Channels Card */}
            <div className="rounded-3xl border border-white/10 bg-[#151513] p-6 sm:p-7">
              <h2 className="text-xl font-bold text-white">
                Follow Codex Universe
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                Connect with us across our official social channels.
              </p>
              <div className="mt-5 space-y-2.5">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-medium text-white/85 transition-colors hover:border-brand-blue hover:bg-brand-blue/15 hover:text-white"
                  >
                    <span>
                      {social.name}{" "}
                      <span className="text-xs text-white/50">
                        ({social.handle})
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
