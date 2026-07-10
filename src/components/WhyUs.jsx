import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, HeartHandshake, Compass } from 'lucide-react';

const WhyUs = () => {
  const stats = [
    { target: 15000, suffix: '+', label: 'Happy Travelers' },
    { target: 250, suffix: '+', label: 'Tour Packages' },
    { target: 150, suffix: '+', label: 'Expert Guides' },
    { target: 4.9, suffix: '/5', label: 'Google Rating' }
  ];

  const features = [
    {
      icon: <Award className="w-8 h-8 text-accent" />,
      title: 'Award-Winning Travel Partner',
      desc: 'Recognized as one of India\'s best travel agencies in 2024 for custom adventure designs.'
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-accent" />,
      title: 'Safe & Secure Bookings',
      desc: '100% verified hotels, certified local cab drivers, and secure, transparent payments.'
    },
    {
      icon: <HeartHandshake className="w-8 h-8 text-accent" />,
      title: '24/7 Premium Support',
      desc: 'Our dedicated holiday managers are always available on call and WhatsApp to assist during your trip.'
    },
    {
      icon: <Compass className="w-8 h-8 text-accent" />,
      title: 'Tailored Itineraries',
      desc: 'Choose from Normal, Deluxe, or Premium package tiers or configure your custom dream plan.'
    }
  ];

  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Background glowing decorations */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20 text-center">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-md border border-primary/5"
            >
              <h3 className="text-3xl sm:text-4xl font-extrabold text-primary mb-1">
                {stat.target}
                <span className="text-accent">{stat.suffix}</span>
              </h3>
              <p className="text-xs sm:text-sm font-medium text-slate-500 uppercase tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block bg-primary/5 border border-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
            Why Choose Us
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Making Your Travel <span className="text-gradient">Extraordinary</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            We handle everything from customized cab transfers and premium accommodations to sightseeing entry tickets, so you can enjoy pure bliss.
          </p>
        </div>

        {/* Features 3D Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: idx * 0.15 }}
              whileHover={{ 
                y: -8, 
                rotateX: 3, 
                rotateY: 3,
                boxShadow: "0 20px 40px rgba(10,61,98,0.12)",
              }}
              style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
              className="bg-white rounded-3xl p-8 border border-primary/5 shadow-lg flex flex-col items-start text-left cursor-pointer transition-all duration-300"
            >
              <div className="bg-accent/10 p-4 rounded-2xl mb-6 shadow-inner" style={{ transform: 'translateZ(20px)' }}>
                {feature.icon}
              </div>
              <h3 className="font-bold text-lg text-slate-900 mb-3" style={{ transform: 'translateZ(10px)' }}>
                {feature.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyUs;
