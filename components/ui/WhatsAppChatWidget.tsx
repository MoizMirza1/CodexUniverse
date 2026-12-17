"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Send, X } from "lucide-react";
import { WHATSAPP_CONFIG } from "@/constants/site";

export function WhatsAppChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const openWhatsApp = (textToSend: string) => {
    const trimmed = textToSend.trim();
    const finalMessage =
      trimmed || "Hi Codex Universe! I'd like to discuss a project.";
    const cleanPhone = WHATSAPP_CONFIG.phoneNumber.replace(/\D/g, "");
    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
      finalMessage
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openWhatsApp(message);
    setMessage("");
  };

  return (
    <div className="fixed bottom-6 right-5 z-50 sm:right-7">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.95 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 w-[calc(100vw-2.5rem)] max-w-[360px] overflow-hidden rounded-3xl border border-white/15 bg-[#161614] text-white shadow-[0_24px_64px_rgba(0,0,0,0.65)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-gradient-to-r from-brand-blue to-[#0c56c8] px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-white/25 bg-brand-black">
                  <Image
                    src="/images/brand/logo-icon.png"
                    alt="Codex Universe"
                    width={40}
                    height={40}
                    sizes="40px"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-brand-blue bg-emerald-400" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">
                    {WHATSAPP_CONFIG.displayName}
                  </p>
                  <p className="text-[11px] text-white/80">
                    {WHATSAPP_CONFIG.statusText}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-4 p-5">
              {/* Welcome Bubble */}
              <div className="rounded-2xl rounded-tl-sm border border-white/10 bg-white/[0.05] p-3.5 text-xs leading-relaxed text-white/85">
                {WHATSAPP_CONFIG.welcomeMessage}
              </div>

              {/* Quick Topic Chips */}
              <div className="space-y-2">
                <p className="text-[11px] font-medium text-white/45">
                  Quick topics:
                </p>
                <div className="flex flex-wrap gap-2">
                  {WHATSAPP_CONFIG.quickReplies.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() =>
                        openWhatsApp(
                          `Hi Codex Universe! I'm interested in ${topic}.`
                        )
                      }
                      className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-white/85 transition-colors hover:border-brand-blue hover:bg-brand-blue/20 hover:text-white cursor-pointer"
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-white/10 bg-[#121210] p-3"
            >
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message..."
                className="flex-1 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2.5 text-xs text-white placeholder:text-white/40 focus:border-brand-blue focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send on WhatsApp"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-blue text-white shadow-md transition-transform hover:scale-105 active:scale-95 cursor-pointer"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Launcher Button */}
      <motion.button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close WhatsApp chat" : "Open WhatsApp chat"}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-brand-blue text-white shadow-[0_10px_32px_rgba(22,119,255,0.5)] transition-colors hover:bg-brand-blue/90 cursor-pointer"
      >
        {/* Subtle online pulse dot */}
        {!isOpen && (
          <span className="absolute right-1 top-1 flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-brand-blue bg-emerald-400" />
          </span>
        )}
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <MessageCircle className="h-6 w-6" />
        )}
      </motion.button>
    </div>
  );
}
