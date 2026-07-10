import React from 'react';

const WhatsAppFloat = () => {
  const whatsappNumber = "918896285302";
  const defaultText = "Hi TripIndian! I am looking to book a customized adventure trip. Please share details.";
  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(defaultText)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-emerald-500 hover:bg-emerald-600 w-14 h-14 rounded-full flex items-center justify-center text-white shadow-xl hover:scale-108 transition-all duration-300 group cursor-pointer border-none"
      aria-label="Chat on WhatsApp"
    >
      {/* Pulse Animations */}
      <span className="absolute inset-0 rounded-full bg-emerald-500/50 animate-ping -z-1" />
      
      {/* Icon */}
      <i className="fab fa-whatsapp text-2xl" />

      {/* Tooltip */}
      <span className="absolute right-16 scale-0 group-hover:scale-100 bg-slate-900/95 backdrop-blur-sm text-white text-[11px] font-bold py-1.5 px-3.5 rounded-xl shadow-lg transition-transform duration-200 origin-right whitespace-nowrap border border-white/5 select-none">
        Chat with us!
      </span>
    </a>
  );
};

export default WhatsAppFloat;
