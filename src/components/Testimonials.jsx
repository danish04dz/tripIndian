import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, CheckCircle, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials = () => {
  const reviews = [
    {
      initials: 'RS',
      gradient: 'from-pink-500 to-rose-400',
      author: 'Rahul & Sneha',
      category: 'Honeymoon – Kashmir',
      quote: "TripIndian made our honeymoon in Kashmir absolutely heavenly! The luxury houseboat stay, the romantic candlelit dinner overlooking Dal Lake, and the snow fields of Gulmarg were perfectly managed.",
      rating: 5
    },
    {
      initials: 'AP',
      gradient: 'from-blue-500 to-cyan-400',
      author: 'Arjun Patel',
      category: 'Group Trip – Manali',
      quote: "We booked a group trip to Manali with 12 friends and TripIndian handled everything seamlessly. The Rohtang Pass experience in the snow was epic! The pricing was transparent with zero hidden charges.",
      rating: 5
    },
    {
      initials: 'PM',
      gradient: 'from-teal-500 to-emerald-400',
      author: 'Priya Mehta',
      category: 'Premium – Andaman',
      quote: "Andaman Premium package was worth every single rupee! 5-star resort, scuba diving, sunset cruise – the team's attention to detail is extraordinary. TripIndian truly knows how to create luxury experiences!",
      rating: 5
    },
    {
      initials: 'SK',
      gradient: 'from-amber-500 to-yellow-400',
      author: 'Sunita Kumari',
      category: 'Family Tour – Darjeeling',
      quote: "Took my entire family to Darjeeling and Gangtok – the toy train experience, tea garden walks, and Kanchenjunga views at sunrise were unforgettable. My parents and kids both loved it equally!",
      rating: 4
    },
    {
      initials: 'VG',
      gradient: 'from-purple-500 to-indigo-400',
      author: 'Vivek Gupta',
      category: 'Group Trip – Goa',
      quote: "Booked Goa package for my bachelor's party – 15 guys and TripIndian absolutely nailed it! Beach resort was stunning, the Baga Beach nights were epic. The group discount saved us a fortune too!",
      rating: 5
    }
  ];

  const [index, setIndex] = useState(0);

  const prevSlide = () => {
    setIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-rose-500/5 rounded-full blur-3xl" />
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Section Header */}
        <div className="mb-12">
          <span className="inline-block bg-rose-50 border border-rose-200 text-rose-600 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
            Guest Reviews
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-3">
            Loved by <span className="text-gradient">Thousands</span> of Travelers
          </h2>
          <p className="text-sm sm:text-base text-slate-500 max-w-lg mx-auto">
            Read what our real guests say about their customized holiday experience with TripIndian.
          </p>
        </div>

        {/* Testimonial card slider */}
        <div className="relative min-h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-100 shadow-xl w-full text-left flex flex-col items-start gap-6 relative"
            >
              {/* Quote Mark */}
              <Quote className="absolute top-8 right-8 w-16 h-16 text-slate-100 shrink-0 pointer-events-none" />

              {/* Stars */}
              <div className="flex text-amber-400 select-none">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < reviews[index].rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} />
                ))}
              </div>

              {/* Quote Text */}
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium italic relative z-10">
                "{reviews[index].quote}"
              </p>

              {/* Author info */}
              <div className="flex items-center gap-4 mt-2">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${reviews[index].gradient} flex items-center justify-center text-white font-extrabold text-sm shadow-md`}>
                  {reviews[index].initials}
                </div>
                <div className="flex flex-col">
                  <strong className="text-slate-800 text-sm sm:text-base flex items-center gap-1.5">
                    {reviews[index].author}
                    <span className="text-[10px] text-teal-600 font-bold bg-teal-50 border border-teal-200 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <CheckCircle className="w-3 h-3 text-teal-600 fill-teal-50" /> Verified Trip
                    </span>
                  </strong>
                  <span className="text-xs text-slate-500 font-medium">{reviews[index].category}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav Controls */}
          <button
            onClick={prevSlide}
            className="absolute left-[-20px] sm:left-[-60px] top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white hover:bg-slate-50 shadow-md border border-slate-100 flex items-center justify-center text-slate-600 hover:text-primary transition-colors cursor-pointer border-none"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-[-20px] sm:right-[-60px] top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white hover:bg-slate-50 shadow-md border border-slate-100 flex items-center justify-center text-slate-600 hover:text-primary transition-colors cursor-pointer border-none"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Bullet Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {reviews.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === idx ? 'w-6 bg-rose-500' : 'w-2 bg-slate-300'
              }`}
            />
          ))}
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-16 text-center select-none">
          <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex flex-col items-center gap-2">
            <i className="fas fa-award text-accent text-lg"></i>
            <span className="text-[10px] sm:text-xs font-bold text-slate-600">Best Agency 2024</span>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex flex-col items-center gap-2">
            <i className="fas fa-certificate text-accent text-lg"></i>
            <span className="text-[10px] sm:text-xs font-bold text-slate-600">Ministry Approved</span>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex flex-col items-center gap-2">
            <i className="fab fa-google text-accent text-lg"></i>
            <span className="text-[10px] sm:text-xs font-bold text-slate-600">4.9/5 Rating Reviews</span>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex flex-col items-center gap-2">
            <i className="fas fa-shield-alt text-accent text-lg"></i>
            <span className="text-[10px] sm:text-xs font-bold text-slate-600">IATA Member</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
