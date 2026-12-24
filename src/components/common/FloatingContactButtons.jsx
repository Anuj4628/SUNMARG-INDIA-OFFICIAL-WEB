import { Phone } from 'lucide-react';

/**
 * Official WhatsApp brand icon mark.
 */
function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 32 32"
      className="h-6 w-6 sm:h-7 sm:w-7 fill-white"
      aria-hidden="true"
    >
      <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.458 1.712 6.398L3.09 29.06l6.826-1.79A12.74 12.74 0 0 0 16.004 28.8c7.06 0 12.8-5.74 12.8-12.8s-5.74-12.8-12.8-12.8zm0 23.432a10.6 10.6 0 0 1-5.408-1.482l-.388-.23-4.05 1.062 1.08-3.948-.252-.404a10.58 10.58 0 0 1-1.628-5.63c0-5.868 4.776-10.644 10.646-10.644 5.87 0 10.644 4.776 10.644 10.644 0 5.868-4.774 10.632-10.644 10.632zm5.84-7.972c-.32-.16-1.894-.934-2.188-1.04-.294-.108-.508-.16-.72.16-.214.32-.828 1.04-1.014 1.254-.186.214-.374.24-.694.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.896-1.778-2.216-.186-.32-.02-.494.14-.652.144-.144.32-.374.48-.56.16-.188.214-.32.32-.534.108-.214.054-.4-.026-.56-.08-.16-.72-1.734-.988-2.374-.26-.624-.524-.54-.72-.55l-.614-.01c-.214 0-.56.08-.854.4-.294.32-1.122 1.096-1.122 2.672 0 1.574 1.148 3.096 1.308 3.31.16.214 2.258 3.448 5.47 4.834.764.33 1.36.526 1.824.674.766.244 1.464.21 2.016.128.614-.092 1.894-.774 2.16-1.522.268-.748.268-1.388.188-1.522-.08-.134-.294-.214-.614-.374z" />
    </svg>
  );
}

export function FloatingContactButtons() {
  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 flex flex-col items-end gap-3">
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/917021837104"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_-4px_rgba(37,211,102,0.55)] transition-all duration-200 hover:scale-105 hover:shadow-[0_12px_28px_-4px_rgba(37,211,102,0.7)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
      >
        <span className="pointer-events-none hidden lg:block absolute right-full mr-3 whitespace-nowrap rounded-md bg-slate-900 px-3 py-1.5 font-heading text-xs font-bold text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
          Chat on WhatsApp
        </span>
        <WhatsAppIcon />
      </a>

      {/* Call Button */}
      <a
        href="tel:+917021837104"
        aria-label="Call Us Now"
        className="group relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#0A5424] text-white shadow-[0_8px_24px_-4px_rgba(10,84,36,0.5)] transition-all duration-200 hover:scale-105 hover:bg-[#EA580C] hover:shadow-[0_12px_28px_-4px_rgba(234,88,12,0.5)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5424] focus-visible:ring-offset-2"
      >
        <span className="pointer-events-none hidden lg:block absolute right-full mr-3 whitespace-nowrap rounded-md bg-slate-900 px-3 py-1.5 font-heading text-xs font-bold text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
          Call Us Now
        </span>
        <Phone className="h-5 w-5 sm:h-6 sm:w-6 text-white" aria-hidden="true" />
      </a>
    </div>
  );
}
