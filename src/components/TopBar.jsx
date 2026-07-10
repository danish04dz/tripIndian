import React from 'react';

const TopBar = () => {
  const offers = [
    "Kashmir Special: ₹15,999/person",
    "Goa Beach Getaway: ₹8,499/person",
    "Honeymoon Andaman: ₹24,999/couple",
    "Group Manali: ₹10,499/person",
    "Darjeeling Delight: ₹9,999/person",
    "Shimla Winter Special: ₹11,499/person"
  ];

  return (
    <div className="bg-gradient-to-r from-primary-dark via-primary to-primary-light text-white text-xs font-semibold py-2 border-b border-white/10 z-50 relative select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Offers Ticker */}
        <div className="flex items-center gap-3 overflow-hidden flex-1">
          <span className="bg-accent text-white px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase animate-pulse-slow shrink-0 tracking-wider">
            🔥 HOT
          </span>
          <div className="overflow-hidden flex-1 relative h-4">
            <div className="flex gap-12 whitespace-nowrap animate-ticker absolute">
              {[...offers, ...offers].map((offer, idx) => (
                <span key={idx} className="text-white/90 font-medium">
                  {offer} &nbsp;|&nbsp;
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Links */}
        <div className="hidden md:flex items-center gap-6 shrink-0">
          <a href="tel:+918896285302" className="flex items-center gap-1.5 text-white/85 hover:text-gold transition-colors duration-200">
            <i className="fas fa-phone-alt text-[10px]"></i> +91 88962 85302
          </a>
          <a href="mailto:info@tripindian.com" className="flex items-center gap-1.5 text-white/85 hover:text-gold transition-colors duration-200">
            <i className="fas fa-envelope text-[10px]"></i> info@tripindian.com
          </a>
          <a href="https://www.instagram.com/official_tripindian" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-white/85 hover:text-gold transition-colors duration-200">
            <i className="fab fa-instagram text-[10px]"></i> Instagram
          </a>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
