import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Calendar, Users, Star, ArrowRight } from 'lucide-react';

const Hero = () => {
  const slides = [
    { image: '/images/hero_kashmir.png', tag: 'Paradise on Earth', title: 'Experience the Magic of Kashmir', subtitle: 'Floating houseboats, snow peaks, and valleys of endless joy.' },
    { image: '/images/goa_beach.png', tag: 'Sun, Sand & Sea', title: 'Sun-Kissed Golden Goa Getaways', subtitle: 'Indulge in vibrant night life, water sports, and colonial charm.' },
    { image: '/images/manali_snow.png', tag: 'Adventure Capital', title: 'Thrilling Manali Snow Escapes', subtitle: 'Rohtang Pass adventures, paragliding, and clean mountain rivers.' },
    { image: '/images/andaman_beach.png', tag: 'Tropical Paradise', title: 'Serene Andaman Island Cruises', subtitle: 'Pristine white beaches, scuba diving, and private sunset yachts.' }
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const [searchParams, setSearchParams] = useState({
    destination: '',
    date: '',
    travelers: '2'
  });

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const section = document.getElementById('packages');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-screen min-h-[700px] max-h-[1000px] overflow-hidden flex items-center justify-center">
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            style={{ backgroundImage: `url(${slides[current].image})` }}
            className="absolute inset-0 bg-cover bg-center"
          />
        </AnimatePresence>
        {/* Darker Premium overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-tr from-primary-dark/95 via-primary-dark/70 to-transparent opacity-90 z-1" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white flex flex-col items-center">
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-gold mb-6 select-none shadow-inner"
        >
          <Star className="w-3.5 h-3.5 fill-gold stroke-none animate-pulse-slow" />
          {slides[current].tag}
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          key={`title-${current}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl leading-tight tracking-wide mb-6 text-shadow-lg"
        >
          {slides[current].title}
        </motion.h1>

        {/* Hero Subtitle */}
        <motion.p
          key={`sub-${current}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base sm:text-lg lg:text-xl text-slate-200/90 max-w-2xl leading-relaxed mb-10"
        >
          {slides[current].subtitle}
        </motion.p>

        {/* Premium Search Widget */}
        <motion.form
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          onSubmit={handleSearchSubmit}
          className="w-full max-w-4xl bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-full p-3 sm:py-2.5 sm:px-4 shadow-2xl flex flex-col sm:flex-row items-center gap-2 border border-white/10"
        >
          {/* Destination Selection */}
          <div className="flex items-center gap-2.5 px-3 py-2 w-full border-b sm:border-b-0 sm:border-r border-slate-200/60">
            <MapPin className="w-5 h-5 text-accent shrink-0" />
            <div className="flex flex-col items-start w-full">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Destination</label>
              <select
                value={searchParams.destination}
                onChange={(e) => setSearchParams({ ...searchParams, destination: e.target.value })}
                className="w-full bg-transparent text-sm font-semibold text-slate-800 focus:outline-none cursor-pointer py-0.5 border-none"
              >
                <option value="">Where are you going?</option>
                <option value="kashmir">Kashmir</option>
                <option value="goa">Goa</option>
                <option value="andaman">Andaman</option>
                <option value="darjeeling">Darjeeling</option>
                <option value="manali">Manali</option>
                <option value="shimla">Shimla</option>
              </select>
            </div>
          </div>

          {/* Date Selection */}
          <div className="flex items-center gap-2.5 px-3 py-2 w-full border-b sm:border-b-0 sm:border-r border-slate-200/60">
            <Calendar className="w-5 h-5 text-accent shrink-0" />
            <div className="flex flex-col items-start w-full">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Travel Date</label>
              <input
                type="date"
                value={searchParams.date}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setSearchParams({ ...searchParams, date: e.target.value })}
                className="w-full bg-transparent text-sm font-semibold text-slate-800 focus:outline-none cursor-pointer py-0.5 border-none"
              />
            </div>
          </div>

          {/* Travelers Selection */}
          <div className="flex items-center gap-2.5 px-3 py-2 w-full">
            <Users className="w-5 h-5 text-accent shrink-0" />
            <div className="flex flex-col items-start w-full">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Travelers</label>
              <select
                value={searchParams.travelers}
                onChange={(e) => setSearchParams({ ...searchParams, travelers: e.target.value })}
                className="w-full bg-transparent text-sm font-semibold text-slate-800 focus:outline-none cursor-pointer py-0.5 border-none"
              >
                <option value="1">1 Person</option>
                <option value="2">2 Persons (Couple)</option>
                <option value="4">4+ Persons (Family)</option>
                <option value="10">10+ Persons (Group)</option>
              </select>
            </div>
          </div>

          {/* Search Button */}
          <button
            type="submit"
            className="w-full sm:w-auto bg-gradient-to-r from-accent to-accent-light text-white font-bold px-8 py-3.5 sm:py-4 rounded-xl sm:rounded-full flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-accent/30 hover:scale-103 active:scale-98 transition-all duration-300 shrink-0 border-none cursor-pointer"
          >
            <Search className="w-4 h-4" /> Explore
          </button>
        </motion.form>

        {/* Counter indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex justify-center gap-3 mt-8 select-none"
        >
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                current === idx ? 'w-8 bg-gold' : 'w-2.5 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
