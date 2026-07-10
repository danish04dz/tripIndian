import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, ArrowUpRight } from 'lucide-react';

const Destinations = ({ onSelectDestination }) => {
  const destinations = [
    {
      id: 'kashmir',
      name: 'Kashmir',
      tagline: 'Heaven on Earth',
      image: '/images/hero_kashmir.png',
      price: '₹15,999',
      duration: '6–8 Days'
    },
    {
      id: 'goa',
      name: 'Goa',
      tagline: 'Sun, Sand & Party',
      image: '/images/goa_beach.png',
      price: '₹7,999',
      duration: '4–6 Days'
    },
    {
      id: 'andaman',
      name: 'Andaman',
      tagline: 'Island Paradise',
      image: '/images/andaman_beach.png',
      price: '₹24,999',
      duration: '5–7 Days'
    },
    {
      id: 'darjeeling',
      name: 'Darjeeling',
      tagline: 'Queen of Hills',
      image: '/images/darjeeling_tea.png',
      price: '₹9,999',
      duration: '5–7 Days'
    },
    {
      id: 'manali',
      name: 'Manali',
      tagline: 'Adventure Hub',
      image: '/images/manali_snow.png',
      price: '₹10,499',
      duration: '5–7 Days'
    },
    {
      id: 'shimla',
      name: 'Shimla',
      tagline: 'Colonial Magic',
      image: '/images/shimla_hills.png',
      price: '₹11,499',
      duration: '4–6 Days'
    }
  ];

  return (
    <section id="destinations" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block bg-accent/5 border border-accent/10 text-accent text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
            Top Destinations
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Explore India's <span className="text-gradient">Most Liked</span> Cities
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            From peaceful tea gardens and snow-capped Himalayan ridges to tropical ocean waves and golden sandy beaches.
          </p>
        </div>

        {/* Destinations Grid with 3D Tilt Hover */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((dest, idx) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ 
                y: -6,
                rotateX: 2,
                rotateY: 2,
                boxShadow: "0 25px 50px -12px rgba(10,61,98,0.25)"
              }}
              onClick={() => onSelectDestination(dest.id)}
              className="group relative h-[380px] rounded-3xl overflow-hidden shadow-lg border border-slate-100 cursor-pointer transition-all duration-300"
              style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
            >
              {/* Image */}
              <div className="absolute inset-0 bg-cover bg-center scale-103 group-hover:scale-108 transition-transform duration-700 ease-out" style={{ backgroundImage: `url(${dest.image})` }} />
              
              {/* Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/40 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-300" />
              
              {/* Badge */}
              <div className="absolute top-5 left-5 bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-1 rounded-full text-[10px] sm:text-xs font-bold text-gold tracking-wide uppercase">
                {dest.tagline}
              </div>

              {/* Hover Trigger Action Icon */}
              <div className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/25 flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:rotate-45 transition-all duration-300">
                <ArrowUpRight className="w-5 h-5 text-white" />
              </div>

              {/* Content Panel */}
              <div className="absolute bottom-0 left-0 w-full p-6 text-white flex flex-col justify-end">
                <h3 className="font-display font-bold text-2xl sm:text-3xl mb-1 flex items-center gap-1.5">
                  <MapPin className="w-5 h-5 text-accent shrink-0" /> {dest.name}
                </h3>
                
                <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-3">
                  <span className="text-xs sm:text-sm font-semibold text-slate-200">
                    Starting from <span className="text-lg font-bold text-gold">{dest.price}</span>
                  </span>
                  <span className="text-xs font-medium text-slate-300 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {dest.duration}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Destinations;
