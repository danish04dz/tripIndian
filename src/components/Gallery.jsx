import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X } from 'lucide-react';

const Gallery = () => {
  const images = [
    { src: '/images/hero_kashmir.png', caption: 'Dal Lake, Kashmir', span: 'row-span-2' },
    { src: '/images/goa_beach.png', caption: 'Calangute Beach, Goa', span: '' },
    { src: '/images/manali_snow.png', caption: 'Rohtang Pass, Manali', span: '' },
    { src: '/images/adventure_collage.png', caption: 'Adventure Activities', span: 'col-span-2' },
    { src: '/images/andaman_beach.png', caption: 'Radhanagar Beach, Andaman', span: '' },
    { src: '/images/darjeeling_tea.png', caption: 'Tea Gardens, Darjeeling', span: '' },
    { src: '/images/honeymoon_couple.png', caption: 'Honeymoon Special', span: 'row-span-2' },
    { src: '/images/shimla_hills.png', caption: 'Mall Road, Shimla', span: '' },
    { src: '/images/group_trip.png', caption: 'Group Trek, Himalayas', span: '' }
  ];

  const [activeImage, setActiveImage] = useState(null);

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block bg-primary/5 border border-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
            Trip Memories
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Moments from the <span className="text-gradient">Journey</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Real photos from our travelers – authentic experiences, happy faces, and gorgeous locations.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 auto-rows-[200px]">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              onClick={() => setActiveImage(img)}
              className={`relative overflow-hidden rounded-3xl group cursor-pointer shadow-md border border-slate-100 ${img.span}`}
            >
              <img
                src={img.src}
                alt={img.caption}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-primary-dark/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white" />
              
              <div className="absolute inset-0 flex flex-col justify-end p-5 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-3 group-hover:translate-y-0">
                <Maximize2 className="w-5 h-5 text-gold mb-2.5" />
                <span className="font-semibold text-sm sm:text-base">{img.caption}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox Pop-up */}
        <AnimatePresence>
          {activeImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveImage(null)}
              className="fixed inset-0 bg-primary-dark/95 backdrop-blur-md z-50 flex items-center justify-center p-4 cursor-zoom-out"
            >
              <button
                onClick={() => setActiveImage(null)}
                className="absolute top-6 right-6 text-white hover:text-gold p-2 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 transition-colors cursor-pointer border-none"
              >
                <X className="w-6 h-6" />
              </button>

              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl w-full max-h-[85vh] bg-slate-950 rounded-3xl overflow-hidden border border-white/10 shadow-2xl flex flex-col cursor-default"
              >
                <img
                  src={activeImage.src}
                  alt={activeImage.caption}
                  className="w-full h-auto max-h-[75vh] object-contain bg-slate-950"
                />
                <div className="bg-primary-dark/55 backdrop-blur-md p-5 border-t border-white/5 text-center">
                  <p className="text-white font-semibold text-base sm:text-lg">{activeImage.caption}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default Gallery;
