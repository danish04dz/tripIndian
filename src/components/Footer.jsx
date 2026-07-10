import React, { useState } from 'react';
import { Mail, Send, Award, ShieldCheck } from 'lucide-react';

const Footer = ({ onShowSuccessToast }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      onShowSuccessToast('📧 Subscribed! Get ready for exclusive travel deals!');
      setEmail('');
      setSubscribed(false);
    }, 1500);
  };

  return (
    <footer className="bg-primary-dark text-slate-300 border-t border-white/5 pt-16 select-none relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/5">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <a href="#home" className="flex items-center gap-3">
              <img
                src="/images/tripindian_logo.jpg"
                alt="TripIndian Logo"
                className="w-12 h-12 object-cover rounded-xl border border-white/10"
              />
              <span className="font-display font-bold text-2xl text-white tracking-wide">
                Trip<span className="text-accent">Indian</span>
              </span>
            </a>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              India's most trusted travel partner – crafting extraordinary journeys across India's most beautiful destinations since 2016.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3">
              <a href="https://www.instagram.com/official_tripindian" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-xl bg-white/5 hover:bg-accent border border-white/10 flex items-center justify-center text-white hover:-translate-y-0.5 transition-all">
                <i className="fab fa-instagram text-sm" />
              </a>
              <a href="#" className="w-8 h-8 rounded-xl bg-white/5 hover:bg-accent border border-white/10 flex items-center justify-center text-white hover:-translate-y-0.5 transition-all">
                <i className="fab fa-facebook-f text-sm" />
              </a>
              <a href="#" className="w-8 h-8 rounded-xl bg-white/5 hover:bg-accent border border-white/10 flex items-center justify-center text-white hover:-translate-y-0.5 transition-all">
                <i className="fab fa-youtube text-sm" />
              </a>
              <a href="https://wa.me/918896285302" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-xl bg-white/5 hover:bg-accent border border-white/10 flex items-center justify-center text-white hover:-translate-y-0.5 transition-all">
                <i className="fab fa-whatsapp text-sm" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="flex flex-col gap-2.5 text-xs sm:text-sm font-medium">
              <li><a href="#home" className="hover:text-gold transition-colors">Home</a></li>
              <li><a href="#destinations" className="hover:text-gold transition-colors">Destinations</a></li>
              <li><a href="#packages" className="hover:text-gold transition-colors">Packages</a></li>
              <li><a href="#gallery" className="hover:text-gold transition-colors">Gallery</a></li>
              <li><a href="#testimonials" className="hover:text-gold transition-colors">Reviews</a></li>
            </ul>
          </div>

          {/* Top Cities */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Top Cities</h4>
            <ul className="flex flex-col gap-2.5 text-xs sm:text-sm font-medium">
              <li><a href="#destinations" className="hover:text-gold transition-colors">Kashmir</a></li>
              <li><a href="#destinations" className="hover:text-gold transition-colors">Goa</a></li>
              <li><a href="#destinations" className="hover:text-gold transition-colors">Darjeeling</a></li>
              <li><a href="#destinations" className="hover:text-gold transition-colors">Andaman</a></li>
              <li><a href="#destinations" className="hover:text-gold transition-colors">Manali</a></li>
            </ul>
          </div>

          {/* Newsletter signup */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Newsletter</h4>
            <p className="text-xs text-slate-400 leading-normal mb-2">
              Subscribe for exclusive holiday packages, early-bird deals, and safety tips!
            </p>
            <form onSubmit={handleSubscribe} className="flex rounded-xl overflow-hidden border border-white/10 bg-white/5 p-1 w-full max-w-sm">
              <input
                type="email"
                required
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent px-3 text-xs text-white focus:outline-none placeholder-slate-500 border-none"
              />
              <button
                type="submit"
                disabled={subscribed}
                className="bg-accent hover:bg-accent-dark text-white w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border-none cursor-pointer hover:scale-102 transition-transform"
              >
                {subscribed ? <i className="fas fa-check text-xs" /> : <Send className="w-3.5 h-3.5" />}
              </button>
            </form>
            <div className="flex items-center gap-4 text-[10px] sm:text-xs text-slate-400 mt-4 border-t border-white/5 pt-4">
              <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-accent" /> IATA Certified</span>
              <span className="flex items-center gap-1"><Award className="w-4 h-4 text-accent" /> Govt. Approved</span>
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] sm:text-xs text-slate-500 font-semibold uppercase tracking-wider">
          <p>© 2024 TripIndian. All Rights Reserved. | Made with ❤️ for India</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Terms & Conditions</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Cancellation Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
