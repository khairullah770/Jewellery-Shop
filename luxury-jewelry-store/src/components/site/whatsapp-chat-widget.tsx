"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageCircleMore, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_NUMBER = "93788158249";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hello, I am interested in Afghan jewellery and clothing. Please share more details.",
);

export function WhatsAppChatWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      {open ? (
        <div className="mb-3 w-[min(92vw,22rem)] overflow-hidden rounded-[28px] border border-white/15 bg-[#0f0b07] text-white shadow-[0_20px_80px_rgba(0,0,0,0.35)]">
          <div className="flex items-start justify-between gap-4 border-b border-white/10 px-4 py-4">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-[#d7b67a]">WhatsApp</p>
              <h3 className="mt-2 text-lg font-semibold">Need help shopping?</h3>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/80 transition hover:bg-white/10 hover:text-white"
              aria-label="Close WhatsApp chat widget"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-4 px-4 py-4">
            <p className="text-sm leading-6 text-white/72">
              Chat with our team for product details, pricing, custom orders, and wholesale inquiries.
            </p>
            <Link
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
              target="_blank"
              rel="noreferrer"
            >
              <Button className="w-full gap-2 bg-[#25d366] text-[#081b10] hover:bg-[#33e06f]">
                <MessageCircleMore className="h-4 w-4" />
                Chat on WhatsApp
              </Button>
            </Link>
            <p className="text-xs uppercase tracking-[0.25em] text-white/40">Quick support available</p>
          </div>
        </div>
      ) : null}

      <Button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="h-14 w-14 rounded-full bg-[#25d366] p-0 text-[#081b10] shadow-[0_16px_50px_rgba(37,211,102,0.35)] hover:bg-[#33e06f]"
        aria-label="Open WhatsApp chat"
      >
        <MessageCircleMore className="h-6 w-6" />
      </Button>
    </div>
  );
}