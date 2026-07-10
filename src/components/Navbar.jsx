import React, { useState, useEffect } from 'react';
import { Menu, X, PhoneCall, Compass } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);

      // Simple section tracker
      const sections = ['home', 'destinations', 'packages', 'gallery', 'testimonials', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Destinations', href: '#destinations', id: 'destinations' },
    { name: 'Packages', href: '#packages', id: 'packages' },
    { name: 'Gallery', href: '#gallery', id: 'gallery' },
    { name: 'Reviews', href: '#testimonials', id: 'testimonials' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <nav
      className={`w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-2 border-b border-primary/10'
          : 'bg-white/90 backdrop-blur-sm py-3 border-b border-primary/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <img
              src="/images/tripindian_logo.jpg"
              alt="TripIndian Logo"
              className="w-12 h-12 object-cover rounded-xl shadow-md border border-primary/10 group-hover:scale-105 transition-transform duration-300"
            />
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl text-primary tracking-wide leading-none">
                Trip<span className="text-accent">Indian</span>
              </span>
              <span className="text-[10px] text-slate-500 font-semibold tracking-widest uppercase mt-1">
                Explore · Experience · Evolve
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`relative px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 hover:text-primary ${
                  activeSection === link.id ? 'text-primary font-bold' : 'text-slate-600'
                }`}
              >
                {link.name}
                {activeSection === link.id && (
                  <span className="absolute bottom-1.5 left-4 right-4 h-0.5 bg-gradient-to-r from-accent to-gold rounded-full" />
                )}
              </a>
            ))}
          </div>

          {/* Nav Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="#packages"
              className="flex items-center gap-2 bg-gradient-to-r from-primary to-primary-light text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-lg hover:from-accent hover:to-accent-light hover:shadow-accent/30 hover:-translate-y-0.5 transition-all duration-300"
            >
              <Compass className="w-4 h-4" /> Book Now
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-primary hover:text-accent p-2 rounded-lg transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="lg:hidden bg-white/98 border-b border-primary/10 shadow-xl absolute top-full left-0 w-full p-4 flex flex-col gap-2">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`px-4 py-3 rounded-lg text-base font-semibold hover:bg-slate-50 transition-colors ${
                activeSection === link.id ? 'text-primary bg-primary/5 font-bold' : 'text-slate-600'
              }`}
            >
              {link.name}
            </a>
          ))}
          <div className="border-t border-slate-100 pt-4 mt-2 px-4 flex flex-col gap-3">
            <a
              href="#packages"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary-light text-white font-semibold py-3 rounded-full shadow-lg"
            >
              <Compass className="w-4 h-4" /> Book Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
