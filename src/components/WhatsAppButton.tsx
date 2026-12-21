import React from 'react';

export const WHATSAPP_NUMBER = '918688353005';

export const getWhatsAppUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
    <path d="M16.004 3.2c-7.07 0-12.804 5.734-12.804 12.804 0 2.256.59 4.458 1.71 6.398L3.09 28.8l6.58-1.726a12.74 12.74 0 0 0 6.334 1.676h.005c7.068 0 12.801-5.734 12.801-12.804 0-3.42-1.332-6.636-3.75-9.056a12.72 12.72 0 0 0-9.056-3.69Zm0 23.38h-.004a10.6 10.6 0 0 1-5.402-1.478l-.388-.23-3.904 1.024 1.042-3.806-.252-.4a10.58 10.58 0 0 1-1.622-5.686c0-5.862 4.77-10.632 10.634-10.632 2.84 0 5.51 1.106 7.516 3.116a10.56 10.56 0 0 1 3.112 7.52c0 5.862-4.768 10.572-10.73 10.572Zm5.832-7.96c-.32-.16-1.894-.934-2.186-1.042-.294-.106-.508-.16-.72.16-.214.32-.828 1.042-1.014 1.254-.186.214-.374.24-.694.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.896-1.778-2.216-.186-.32-.02-.494.14-.652.144-.144.32-.374.48-.56.16-.188.214-.32.32-.534.108-.214.054-.4-.026-.56-.08-.16-.72-1.734-.986-2.374-.26-.624-.524-.54-.72-.55l-.614-.01c-.214 0-.56.08-.854.4-.294.32-1.12 1.094-1.12 2.668 0 1.574 1.146 3.094 1.306 3.308.16.214 2.256 3.446 5.466 4.832.764.33 1.36.526 1.824.674.766.244 1.464.21 2.016.128.614-.092 1.894-.774 2.16-1.522.266-.746.266-1.386.186-1.52-.08-.134-.294-.214-.614-.374Z" />
  </svg>
);

export const WhatsAppFloat: React.FC = () => {
  const url = getWhatsAppUrl(
    'Hello Glint Pharmaceuticals, I would like to inquire about your products and distribution.'
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Glint Pharmaceuticals on WhatsApp"
      className="group fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] text-white p-3.5 sm:pl-4 sm:pr-5 sm:py-3 shadow-[0_10px_28px_-6px_rgba(37,211,102,0.55)] hover:bg-[#1EBE5D] hover:-translate-y-0.5 active:scale-95 transition-all"
    >
      <span className="relative flex items-center justify-center">
        <span
          className="animate-beacon-ring absolute inline-flex h-full w-full rounded-full bg-white/60"
          aria-hidden="true"
        />
        <WhatsAppIcon className="relative w-6 h-6" />
      </span>
      <span className="hidden sm:inline text-[13.5px] font-semibold tracking-tight">
        WhatsApp
      </span>
    </a>
  );
};
