"use client";

import { MessageCircle } from "lucide-react";

interface WhatsAppButtonProps {
  phoneNumber?: string;
  message?: string;
}

export default function WhatsAppButton({
  phoneNumber = "9100888292",
  message = "Hello! I would like to know more about your packaging solutions.",
}: WhatsAppButtonProps) {
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message,
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="
        fixed
        bottom-6
        right-6
        z-50
        group
      "
    >
      {/* PING */}
      <div
        className="
          absolute
          inset-0
          rounded-full
          bg-[#25D366]
          animate-ping
          opacity-20
        "
      />

      {/* BUTTON */}
      <div
        className="
          relative
          flex
          items-center
          justify-center
          w-16
          h-16
          rounded-full
          bg-[#25D366]
          text-white
          shadow-2xl
          transition-all
          duration-300
          hover:scale-110
          hover:shadow-[0_10px_30px_rgba(37,211,102,0.4)]
        "
      >
        <MessageCircle size={32} strokeWidth={2.4} />
      </div>

      {/* TOOLTIP */}
      <div
        className="
          absolute
          right-20
          top-1/2
          -translate-y-1/2
          whitespace-nowrap
          rounded-xl
          bg-primary
          px-4
          py-2
          text-sm
          font-medium
          text-on-primary
          opacity-0
          translate-x-2
          transition-all
          duration-300
          group-hover:opacity-100
          group-hover:translate-x-0
          pointer-events-none
        "
      >
        Chat with us
      </div>
    </a>
  );
}
