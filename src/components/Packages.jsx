import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Clock, Star, Heart, Check, Users, Hotel, Car, Utensils, Ticket } from 'lucide-react';

const Packages = ({ onSelectPackage, packageDetails }) => {
  const [activeTab, setActiveTab] = useState('all');

  const categories = [
    { id: 'all', name: 'All Packages', icon: '🌍' },
    { id: 'adventure', name: 'Adventure', icon: '🏔️' },
    { id: 'honeymoon', name: 'Honeymoon', icon: '💑' },
    { id: 'group', name: 'Group Tours', icon: '👥' },
    { id: 'family', name: 'Family Special', icon: '👨‍👩‍👧' }
  ];

  const packages = [
    {
      id: 'manali-normal',
      category: 'adventure',
      title: 'Manali Adventure Escape',
      location: 'Manali, Himachal Pradesh',
      image: '/images/adventure_collage.png',
      tier: 'Normal',
      tierClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      price: '₹10,499',
      originalPrice: '₹13,499',
      duration: '5 Days / 4 Nights',
      reviews: '128 reviews',
      rating: 4,
      amenities: [
        { icon: <Hotel className="w-3.5 h-3.5" />, text: '3-Star Hotel' },
        { icon: <Car className="w-3.5 h-3.5" />, text: 'Cab Service' },
        { icon: <Utensils className="w-3.5 h-3.5" />, text: 'Breakfast' },
        { icon: <Ticket className="w-3.5 h-3.5" />, text: 'All Tickets' }
      ],
      highlights: ['Rohtang Pass Visit', 'Solang Valley Snow Sports', 'Hadimba Temple Tour', 'River Crossing Activity']
    },
    {
      id: 'kashmir-honeymoon',
      category: 'honeymoon',
      title: 'Kashmir Honeymoon Bliss',
      location: 'Srinagar, Gulmarg & Pahalgam',
      image: '/images/honeymoon_couple.png',
      tier: 'Deluxe',
      tierClass: 'bg-sky-50 text-sky-700 border-sky-200',
      isPopular: true,
      price: '₹19,999',
      originalPrice: '₹24,999',
      duration: '7 Days / 6 Nights',
      reviews: '247 reviews',
      rating: 5,
      amenities: [
        { icon: <Hotel className="w-3.5 h-3.5" />, text: '4-Star + Houseboat' },
        { icon: <Car className="w-3.5 h-3.5" />, text: 'Premium Cab' },
        { icon: <Utensils className="w-3.5 h-3.5" />, text: 'All Meals' },
        { icon: <Ticket className="w-3.5 h-3.5" />, text: 'Shikara Ride' }
      ],
      highlights: ['Dal Lake Houseboat Stay', 'Gulmarg Gondola Ride', 'Betaab Valley Excursion', 'Candlelit Dinner Setup']
    },
    {
      id: 'andaman-premium',
      category: 'adventure',
      title: 'Andaman Premium Retreat',
      location: 'Havelock & Neil Islands',
      image: '/images/andaman_beach.png',
      tier: 'Premium',
      tierClass: 'bg-amber-50 text-amber-700 border-amber-200',
      price: '₹36,999',
      originalPrice: '₹44,999',
      duration: '8 Days / 7 Nights',
      reviews: '189 reviews',
      rating: 5,
      amenities: [
        { icon: <Hotel className="w-3.5 h-3.5" />, text: '5-Star Resort' },
        { icon: <Car className="w-3.5 h-3.5" />, text: 'Luxury Transfers' },
        { icon: <Utensils className="w-3.5 h-3.5" />, text: 'All Meals' },
        { icon: <Ticket className="w-3.5 h-3.5" />, text: 'Water Sports + Spa' }
      ],
      highlights: ['Radhanagar Beach Sunset', 'Scuba Diving Session', 'Sunset Cruise on Yacht', 'VIP Cell Jail Entry']
    },
    {
      id: 'goa-group',
      category: 'group',
      title: 'Goa Beach Group Bash',
      location: 'North & South Goa Beaches',
      image: '/images/goa_beach.png',
      tier: 'Normal',
      tierClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      price: '₹7,999',
      originalPrice: '₹9,999',
      duration: '4 Days / 3 Nights',
      reviews: '312 reviews',
      rating: 4,
      amenities: [
        { icon: <Hotel className="w-3.5 h-3.5" />, text: 'Beach Resort' },
        { icon: <Car className="w-3.5 h-3.5" />, text: 'AC Coach' },
        { icon: <Utensils className="w-3.5 h-3.5" />, text: 'Breakfast' },
        { icon: <Ticket className="w-3.5 h-3.5" />, text: 'Water Sports' }
      ],
      highlights: ['Baga Beach Nightlife', 'Parasailing & Jet Ski', 'Dudhsagar Waterfalls', 'Heritage Church Tour']
    },
    {
      id: 'darjeeling-family',
      category: 'family',
      title: 'Darjeeling Family Getaway',
      location: 'Darjeeling & Gangtok',
      image: '/images/darjeeling_tea.png',
      tier: 'Deluxe',
      tierClass: 'bg-sky-50 text-sky-700 border-sky-200',
      price: '₹34,999',
      originalPrice: '₹44,999',
      duration: '6 Days / 5 Nights',
      reviews: '96 reviews',
      rating: 4,
      amenities: [
        { icon: <Hotel className="w-3.5 h-3.5" />, text: 'Heritage Hotel' },
        { icon: <Car className="w-3.5 h-3.5" />, text: 'Private SUV' },
        { icon: <Utensils className="w-3.5 h-3.5" />, text: 'All Meals' },
        { icon: <Ticket className="w-3.5 h-3.5" />, text: 'Toy Train Ride' }
      ],
      highlights: ['Tiger Hill Sunrise View', 'Tea Gardens Guided Walk', 'Nathula Pass Border Permit', 'Tsomgo Lake Excursion']
    },
    {
      id: 'shimla-manali-premium',
      category: 'honeymoon',
      title: 'Shimla–Manali Premium Honeymoon',
      location: 'Shimla & Manali Hills',
      image: '/images/shimla_hills.png',
      tier: 'Premium',
      tierClass: 'bg-amber-50 text-amber-700 border-amber-200',
      price: '₹31,199',
      originalPrice: '₹39,999',
      duration: '9 Days / 8 Nights',
      reviews: '154 reviews',
      rating: 5,
      amenities: [
        { icon: <Hotel className="w-3.5 h-3.5" />, text: 'Luxury Resorts' },
        { icon: <Car className="w-3.5 h-3.5" />, text: 'Private SUV' },
        { icon: <Utensils className="w-3.5 h-3.5" />, text: 'All Meals' },
        { icon: <Ticket className="w-3.5 h-3.5" />, text: 'Couples Spa + Snow Activity' }
      ],
      highlights: ['Kufri Mountain Horse Riding', 'Solang Adventure Paragliding', 'Stargazing Romantic Bonfire', 'Rohtang Pass Snow Tour']
    }
  ];

  const handleWhatsAppRedirect = (pkgTitle) => {
    // Normalize and clean string for comparison
    const cleanName = (str) => str.toLowerCase().replace(/[^a-z0-9]/g, '');
    const matchedKey = Object.keys(packageDetails).find(key => 
      cleanName(packageDetails[key].title) === cleanName(pkgTitle)
    );

    let msg = `Hi TripIndian! I am interested in booking this travel package:\n\n`;
    
    if (matchedKey) {
      const pkg = packageDetails[matchedKey];
      msg += `🏔️ *Package:* ${pkg.title}\n`;
      msg += `🏷️ *Tier:* ${pkg.tier}\n`;
      msg += `📍 *Destination:* ${pkg.location}\n`;
      msg += `⏱️ *Duration:* ${pkg.duration}\n`;
      msg += `💰 *Price:* ${pkg.price}\n\n`;
      
      if (pkg.includes && pkg.includes.length > 0) {
        msg += `✅ *Inclusions:*\n` + pkg.includes.map(inc => `  • ${inc}`).join('\n') + `\n`;
      }
    } else {
      msg += `🏔️ *Package:* ${pkgTitle}\n`;
    }
    
    msg += `\nPlease check seat availability and share the itinerary/booking details. Thank you!`;

    const whatsappNumber = "918896285302";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
    window.open(whatsappUrl, '_blank');
  };

  const filteredPackages = activeTab === 'all' 
    ? packages 
    : packages.filter(pkg => pkg.category === activeTab);

  return (
    <section id="packages" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block bg-primary/5 border border-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
            Our Packages
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Choose Your <span className="text-gradient">Perfect</span> Package
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Three tiers crafted for every traveler's budget and desire. Explore the features and select your ideal vacation.
          </p>
        </div>

        {/* Tabs Filter */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-12 select-none">
          {categories.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold border transition-all duration-300 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-primary to-primary-light text-white border-primary shadow-lg shadow-primary/20 scale-102'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-primary/30 hover:bg-slate-50'
              }`}
            >
              <span>{tab.icon}</span>
              {tab.name}
            </button>
          ))}
        </div>

        {/* Packages Grid */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredPackages.map((pkg, idx) => (
              <motion.div
                layout
                key={pkg.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ 
                  y: -8,
                  rotateX: 1.5,
                  rotateY: 1.5,
                  boxShadow: "0 20px 40px rgba(10,61,98,0.12)",
                }}
                className={`bg-white rounded-3xl overflow-hidden shadow-lg border relative flex flex-col h-full group ${
                  pkg.isPopular ? 'border-accent/40 rings-1 rings-accent/10' : 'border-slate-100'
                }`}
                style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
              >
                {/* Popular Ribbon */}
                {pkg.isPopular && (
                  <div className="absolute top-5 right-5 z-10 bg-accent text-white font-extrabold text-[10px] uppercase px-3 py-1 rounded-full animate-pulse-slow shadow-md flex items-center gap-1">
                    ⭐ Most Popular
                  </div>
                )}

                {/* Card Tier Badge */}
                <div className={`absolute top-5 left-5 z-10 font-extrabold text-[10px] uppercase px-3 py-1 rounded-full border shadow-sm ${pkg.tierClass}`}>
                  {pkg.tier}
                </div>

                {/* Package Image */}
                <div className="relative h-56 overflow-hidden shrink-0">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end text-white">
                    <span className="text-xs font-semibold bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10">
                      Save {pkg.tier === 'Premium' ? '18%' : pkg.tier === 'Deluxe' ? '20%' : '15%'}
                    </span>
                    <span className="text-xs font-medium bg-slate-900/40 backdrop-blur-md px-2.5 py-1 rounded-md flex items-center gap-1 border border-white/10">
                      <Clock className="w-3.5 h-3.5" /> {pkg.duration}
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="mb-4">
                    <h3 className="font-display font-bold text-xl text-slate-900 mb-1 line-clamp-1 group-hover:text-primary transition-colors">
                      {pkg.title}
                    </h3>
                    <div className="flex items-center gap-1 text-slate-500 text-xs font-medium">
                      <MapPin className="w-3.5 h-3.5 text-accent shrink-0" /> {pkg.location}
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-1.5 mb-5 select-none">
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3.5 h-3.5 ${i < pkg.rating ? 'fill-amber-400' : 'text-slate-200'}`} />
                      ))}
                    </div>
                    <span className="text-[11px] text-slate-400 font-medium">{pkg.reviews}</span>
                  </div>

                  {/* Amenities Grid */}
                  <div className="grid grid-cols-2 gap-3 mb-6 bg-slate-50 p-3 rounded-xl">
                    {pkg.amenities.map((amenity, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                        <span className="text-primary">{amenity.icon}</span>
                        <span className="line-clamp-1">{amenity.text}</span>
                      </div>
                    ))}
                  </div>

                  {/* Highlights Bullet points */}
                  <div className="mb-6 flex-1">
                    <h4 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-2.5">Package Highlights</h4>
                    <ul className="space-y-2">
                      {pkg.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs font-medium text-slate-600">
                          <Check className="w-3.5 h-3.5 text-teal mt-0.5 shrink-0" />
                          <span className="leading-tight">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Footer & Actions */}
                  <div className="border-t border-slate-100 pt-5 mt-auto">
                    <div className="flex items-end justify-between mb-4">
                      <div>
                        <span className="text-[11px] text-slate-400 line-through block">{pkg.originalPrice}</span>
                        <span className="text-2xl font-black text-primary leading-none">{pkg.price}</span>
                        <span className="text-[10px] text-slate-500 font-semibold ml-1">/{pkg.tier === 'Normal' ? 'person' : 'couple'}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => onSelectPackage(pkg.id)}
                        className="bg-slate-100 hover:bg-slate-200 text-primary font-bold text-xs py-3 rounded-xl transition-all border-none cursor-pointer text-center"
                      >
                        Details
                      </button>
                      <button
                        onClick={() => handleWhatsAppRedirect(pkg.title)}
                        className="bg-gradient-to-r from-accent to-accent-light text-white font-bold text-xs py-3 rounded-xl hover:shadow-md hover:shadow-accent/20 hover:scale-102 active:scale-98 transition-all border-none cursor-pointer text-center"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default Packages;
