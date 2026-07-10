import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Waves, Flame, Compass as Ship } from 'lucide-react';

const Activities = () => {
  const activities = [
    {
      icon: <Waves className="w-6 h-6 text-white" />,
      title: 'River Rafting',
      location: 'Kullu (Beas River) & Goa (Valpoi)',
      desc: 'Fight the white rapids of glacial rivers or navigate forest streams under expert guidance.',
      image: '/images/adventure_collage.png',
      tag: 'Best Seller'
    },
    {
      icon: <Compass className="w-6 h-6 text-white" />,
      title: 'Mountain Trekking',
      location: 'Manali & Shimla Trails',
      desc: 'Trek through pine woods and flowery meadows to viewpoints looking at massive snow peaks.',
      image: '/images/group_trip.png',
      tag: 'Recommended'
    },
    {
      icon: <Ship className="w-6 h-6 text-white" />,
      title: 'Scuba Diving',
      location: 'Havelock Island (Andaman)',
      desc: 'Explore rich coral reefs, marine life, and sunken shipwrecks in crystal clear warm waters.',
      image: '/images/andaman_beach.png',
      tag: '5-Star Rated'
    },
    {
      icon: <Flame className="w-6 h-6 text-white" />,
      title: 'Solang Paragliding',
      location: 'Solang Valley, Manali',
      desc: 'Fly like a bird above lush valleys and snow glaciers with certified tandem pilots.',
      image: '/images/manali_snow.png',
      tag: 'Most Popular'
    }
  ];

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block bg-teal/5 border border-teal/10 text-teal text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
            Adventure Awaits
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Curated <span className="text-gradient">Adventure</span> Activities
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Push your limits and create memories that last forever with our certified safety-first adventure guides.
          </p>
        </div>

        {/* Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {activities.map((act, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-md group cursor-pointer transition-all duration-300"
            >
              {/* Image Frame */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={act.image}
                  alt={act.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 to-transparent" />
                
                {/* Floating Activity Tag */}
                <div className="absolute top-4 left-4 bg-teal text-white font-extrabold text-[9px] uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-md">
                  {act.tag}
                </div>

                {/* Floating Circle Icon */}
                <div className="absolute bottom-4 left-4 w-11 h-11 rounded-full bg-accent flex items-center justify-center shadow-lg transform group-hover:scale-105 transition-transform duration-300">
                  {act.icon}
                </div>
              </div>

              {/* Body Text */}
              <div className="p-6">
                <h3 className="font-bold text-lg text-slate-900 mb-1 group-hover:text-primary transition-colors">
                  {act.title}
                </h3>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-3">
                  📍 {act.location}
                </span>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {act.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Activities;
