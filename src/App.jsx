import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, ShieldCheck, Sun, Thermometer, Route, Sparkles, MapPin, Compass } from 'lucide-react';

import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyUs from './components/WhyUs';
import Destinations from './components/Destinations';
import Packages from './components/Packages';
import Activities from './components/Activities';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import BookingForm from './components/BookingForm';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

// Package detailed itineraries & items
const packageDetails = {
  'manali-normal': {
    title: 'Manali Adventure Escape',
    tier: 'Normal Package',
    img: '/images/adventure_collage.png',
    price: '₹10,499',
    originalPrice: '₹13,499',
    duration: '5 Days / 4 Nights',
    location: 'Manali, Himachal Pradesh',
    includes: ['3-Star Hotel Accommodation', 'Daily Breakfast', 'AC Cab Service', 'Entry Tickets', 'All Transfers'],
    excludes: ['Airfare/Train fare', 'Personal expenses', 'Lunches & Dinners', 'Adventure sports charges'],
    itinerary: [
      { day: 'Day 1', title: 'Arrival & Local Sightseeing', desc: 'Arrive Manali, check-in, visit Hadimba Temple, Van Vihar, Mall Road evening walk.' },
      { day: 'Day 2', title: 'Rohtang Pass', desc: 'Early start for Rohtang Pass (subject to permit), snow activities, enjoy the views.' },
      { day: 'Day 3', title: 'Solang Valley', desc: 'Day at Solang Valley – snow activities, paragliding, zip-lining (own cost).' },
      { day: 'Day 4', title: 'Kullu & River Rafting', desc: 'Kullu Akhara Bazaar shopping, river rafting in Beas, local temples.' },
      { day: 'Day 5', title: 'Departure', desc: 'Breakfast, check-out, transfer to bus stand / airport. Tour ends with sweet memories!' }
    ]
  },
  'kashmir-honeymoon': {
    title: 'Kashmir Honeymoon Bliss',
    tier: 'Deluxe Package',
    img: '/images/honeymoon_couple.png',
    price: '₹19,999',
    originalPrice: '₹24,999',
    duration: '7 Days / 6 Nights',
    location: 'Kashmir, Jammu & Kashmir',
    includes: ['4-Star Hotel + Luxury Houseboat', 'All Meals (Breakfast + Dinner)', 'Premium Cab', 'All Entry Tickets', 'Shikara Ride', 'Candle-Light Dinner Setup'],
    excludes: ['Airfare/Train fare', 'Adventure activities', 'Personal shopping', 'Spa services'],
    itinerary: [
      { day: 'Day 1', title: 'Arrive Srinagar', desc: 'Airport pickup, houseboat check-in on Dal Lake, evening Shikara ride at sunset.' },
      { day: 'Day 2', title: 'Srinagar Sightseeing', desc: 'Mughal Gardens (Shalimar, Nishat, Chashme Shahi), Shankaracharya Temple, Dal Lake shopping.' },
      { day: 'Day 3', title: 'Gulmarg – Snow Paradise', desc: 'Drive to Gulmarg, Gondola Cable Car ride, snow activities, romantic meadow walks.' },
      { day: 'Day 4', title: 'Pahalgam Valley', desc: 'Drive to Pahalgam, Betaab Valley, Aru Valley, Baisaran meadows. River walk.' },
      { day: 'Day 5', title: 'Sonmarg Day Trip', desc: 'Glacier views at Sonmarg, Thajiwas Glacier, horse riding, scenic valley drive.' },
      { day: 'Day 6', title: 'Srinagar Leisure + Romantic Dinner', desc: 'Local bazaar shopping, Jama Masjid, candle-light dinner by Dal Lake.' },
      { day: 'Day 7', title: 'Departure', desc: 'Morning breakfast on houseboat, airport transfer. Goodbye Kashmir!' }
    ]
  },
  'andaman-premium': {
    title: 'Andaman Premium Retreat',
    tier: 'Premium Package',
    img: '/images/andaman_beach.png',
    price: '₹36,999',
    originalPrice: '₹44,999',
    duration: '8 Days / 7 Nights',
    location: 'Port Blair, Havelock, Neil Island',
    includes: ['5-Star Beachside Resort', 'All Meals', 'Luxury AC Cab', 'All Entry Tickets', 'Scuba Diving Session', 'Snorkeling', 'Sea Walk', 'Sunset Cruise', 'Spa Session'],
    excludes: ['Airfare', 'Extra alcohol', 'Personal shopping', 'Tips & gratuities'],
    itinerary: [
      { day: 'Day 1', title: 'Arrive Port Blair', desc: 'Airport pickup, 5-star resort check-in, Cellular Jail Light & Sound Show evening.' },
      { day: 'Day 2', title: 'Port Blair Sightseeing', desc: 'Ross Island, North Bay (snorkeling), Corbyn\'s Cove Beach, Anthropological Museum.' },
      { day: 'Day 3', title: 'Ferry to Havelock', desc: 'Ferry to Havelock (Swaraj Dweep), Radhanagar Beach – Asia\'s Best Beach, resort evening.' },
      { day: 'Day 4', title: 'Scuba Diving Adventure', desc: 'Certified scuba diving session in Elephant Beach, sea walk experience, coral snorkeling.' },
      { day: 'Day 5', title: 'Neil Island Day Trip', desc: 'Visit Neil Island, Natural Rock Bridge, beach relaxation, sunset point.' },
      { day: 'Day 6', title: 'Spa & Leisure', desc: 'Morning yoga on beach, couples spa treatment, sunset cruise on luxury yacht.' },
      { day: 'Day 7', title: 'Glass-Bottom Boat & Shopping', desc: 'Glass-bottom boat ride, marine museum, Aberdeen Bazaar shopping for pearls & shells.' },
      { day: 'Day 8', title: 'Departure', desc: 'Breakfast, check-out, airport transfer. Your island paradise memories last forever!' }
    ]
  },
  'goa-group': {
    title: 'Goa Beach Group Bash',
    tier: 'Normal Package',
    img: '/images/goa_beach.png',
    price: '₹7,999',
    originalPrice: '₹9,999',
    duration: '4 Days / 3 Nights',
    location: 'North Goa & South Goa',
    includes: ['Beach Resort Stay', 'Daily Breakfast', 'AC Mini-Bus for Group', 'Entry Tickets', 'Water Sports Package'],
    excludes: ['Airfare/Train', 'Personal expenses', 'Lunches & Dinners', 'Casino entry fees'],
    itinerary: [
      { day: 'Day 1', title: 'Arrive Goa – North Beaches', desc: 'Arrive Goa, check-in, Baga & Calangute Beach, beachside dinner, Tito\'s Lane nightlife.' },
      { day: 'Day 2', title: 'Water Sports & Anjuna', desc: 'Morning water sports (jet ski, parasailing, banana ride), Anjuna Flea Market, Vagator Beach.' },
      { day: 'Day 3', title: 'South Goa & Heritage', desc: 'Dudhsagar Waterfall (seasonal), Old Goa Basilica, Colva Beach, local seafood lunch.' },
      { day: 'Day 4', title: 'Departure', desc: 'Breakfast, souvenir shopping, airport/station transfer. Group memories forever!' }
    ]
  },
  'darjeeling-family': {
    title: 'Darjeeling Family Getaway',
    tier: 'Deluxe Package',
    img: '/images/darjeeling_tea.png',
    price: '₹34,999',
    originalPrice: '₹44,999',
    duration: '6 Days / 5 Nights',
    location: 'Darjeeling & Gangtok, Sikkim',
    includes: ['Heritage Hotel', 'All Meals', 'Private Car', 'All Entry Tickets', 'Toy Train Ride', 'Nathula Permit'],
    excludes: ['Airfare/Train to NJP', 'Tips', 'Personal spending', 'Pony ride charges'],
    itinerary: [
      { day: 'Day 1', title: 'Arrive Darjeeling', desc: 'Pickup from NJP/Bagdogra, Darjeeling check-in, Mall Road walk, evening views.' },
      { day: 'Day 2', title: 'Tiger Hill Sunrise', desc: 'Pre-dawn Tiger Hill for Kanchenjunga sunrise, Ghoom Monastery, Batasia Loop toy train ride.' },
      { day: 'Day 3', title: 'Tea Gardens & Town', desc: 'Happy Valley Tea Estate guided walk & tasting, Padmaja Naidu Zoo, Peace Pagoda.' },
      { day: 'Day 4', title: 'Transfer to Gangtok', desc: 'Scenic drive to Gangtok, Rumtek Monastery, evening MG Road stroll.' },
      { day: 'Day 5', title: 'Nathula Pass', desc: 'Nathula Pass India-China border visit (permit included), Tsomgo Lake, local Tibetan food.' },
      { day: 'Day 6', title: 'Departure', desc: 'Breakfast, Gangtok local market shopping, transfer to NJP/airport. Journey ends!' }
    ]
  },
  'shimla-manali-premium': {
    title: 'Shimla–Manali Premium Honeymoon',
    tier: 'Premium Package',
    img: '/images/shimla_hills.png',
    price: '₹31,199',
    originalPrice: '₹39,999',
    duration: '9 Days / 8 Nights',
    location: 'Shimla & Manali, Himachal Pradesh',
    includes: ['Luxury Mountain Resort', 'All Meals', 'Luxury SUV', 'All Entry Tickets', 'Couples Spa', 'Romantic Bonfire', 'Rohtang Snow Activity'],
    excludes: ['Airfare/Train to Chandigarh', 'Casino & nightclub', 'Personal shopping', 'Optional adventures'],
    itinerary: [
      { day: 'Day 1', title: 'Arrive Chandigarh → Shimla', desc: 'Pickup from Chandigarh, drive to Shimla, luxury resort check-in, Mall Road evening.' },
      { day: 'Day 2', title: 'Shimla Sightseeing', desc: 'Kufri horse riding, Indian Institute of Himalayan Studies, Christ Church, Ridge.' },
      { day: 'Day 3', title: 'Jakhu Temple & Heritage', desc: 'Jakhu Temple trek, Shimla Heritage Walk, Viceregal Lodge, spa afternoon.' },
      { day: 'Day 4', title: 'Drive to Manali', desc: 'Scenic drive via Kullu Valley, Pandoh Dam, arrive Manali, resort check-in.' },
      { day: 'Day 5', title: 'Manali Local & Romantic Bonfire', desc: 'Hadimba Temple, Old Manali, Manu Temple, romantic bonfire with stargazing.' },
      { day: 'Day 6', title: 'Rohtang Pass', desc: 'Rohtang Pass snow experience, couple photoshoot in snow, sledging.' },
      { day: 'Day 7', title: 'Solang Valley Adventure', desc: 'Solang Valley – paragliding (opt), zip-line, ATV ride, evening spa treatment.' },
      { day: 'Day 8', title: 'Leisure & Couples Spa', desc: 'Breakfast in bed, full body couples spa, sunset riverside walk, candlelit dinner.' },
      { day: 'Day 9', title: 'Departure', desc: 'Breakfast, check-out, transfer to Chandigarh. Your mountain fairy tale ends!' }
    ]
  }
};

// Destination Modal Info
const destInfo = {
  kashmir: { name: 'Kashmir', desc: 'Heaven on Earth – Dal Lake, Gulmarg, Pahalgam & Sonmarg await you. Perfect for nature lovers and couples looking for romantic winters.', img: '/images/hero_kashmir.png', best: 'Mar–Jun (Pleasant), Sep–Nov (Autumn), Dec–Feb (Snow)', temp: '5°C – 25°C' },
  goa: { name: 'Goa', desc: 'Sun, sand, sea & soul – India\'s beach paradise with vibrant nightlife, historical churches, spice plantations, and delicious seafood.', img: '/images/goa_beach.png', best: 'Nov–Feb (Winter Festivities), Jun–Sep (Monsoon Greens)', temp: '20°C – 33°C' },
  andaman: { name: 'Andaman', desc: 'Prinstine crystal waters, gorgeous islands, and vibrant coral reefs. Havelock and Neil Islands offer beautiful retreats for sea lovers.', img: '/images/andaman_beach.png', best: 'Oct–May (Calm Seas for Scuba)', temp: '23°C – 30°C' },
  darjeeling: { name: 'Darjeeling', desc: 'Queen of Hills – scenic tea gardens, heritage toy train, Kanchenjunga mountain view, and magical tiger hill sunrises.', img: '/images/darjeeling_tea.png', best: 'Mar–May, Sep–Nov (Clear Skies)', temp: '5°C – 20°C' },
  manali: { name: 'Manali', desc: 'Adventure capital of Northern India. Rohtang Pass, Solang Valley paragliding, and Beas river crossing make it the ultimate Himalayan gateway.', img: '/images/manali_snow.png', best: 'Oct–Jun (Best views & snow)', temp: '-5°C – 25°C' },
  shimla: { name: 'Shimla', desc: 'Colonial hill town with mountain ridges, Mall Road, wood craftsmanship markets, pine forests, and historic toy train paths.', img: '/images/shimla_hills.png', best: 'Mar–Jun (Cool weather), Dec–Jan (Snow season)', temp: '0°C – 25°C' }
};

function App() {
  const [selectedPkg, setSelectedPkg] = useState(null);
  const [selectedDest, setSelectedDest] = useState(null);
  const [toast, setToast] = useState({ visible: false, message: '' });

  const showToast = (message) => {
    setToast({ visible: true, message });
    setTimeout(() => {
      setToast({ visible: false, message: '' });
    }, 4000);
  };

  const handleBookNowFromModal = (pkgTitle) => {
    setSelectedPkg(null);
    setSelectedDest(null);
    
    // Auto-scroll to package section where booking is triggered, then redirect
    const pkgSection = document.getElementById('packages');
    if (pkgSection) {
      pkgSection.scrollIntoView({ behavior: 'smooth' });
    }

    // Build WhatsApp redirect string directly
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
    msg += `\nPlease check seat availability and share details. Thank you!`;

    const whatsappUrl = `https://wa.me/918896285302?text=${encodeURIComponent(msg)}`;
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
    }, 600);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans select-none overflow-x-hidden pt-24 sm:pt-28">
      {/* Structural Headers */}
      <div className="fixed top-0 left-0 w-full z-50">
        <TopBar />
        <Navbar />
      </div>

      {/* Main Pages */}
      <main className="flex-1">
        <Hero />
        <WhyUs />
        <Destinations onSelectDestination={(id) => setSelectedDest(id)} />
        <Packages onSelectPackage={(id) => setSelectedPkg(id)} packageDetails={packageDetails} />
        <Activities />
        <Testimonials />
        <Gallery />
        <BookingForm onShowSuccessToast={showToast} />
        <ContactSection onShowSuccessToast={showToast} />
      </main>

      {/* Footer and floating nodes */}
      <Footer onShowSuccessToast={showToast} />
      <WhatsAppFloat />

      {/* ====== SUCCESS TOAST ====== */}
      <AnimatePresence>
        {toast.visible && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 left-6 z-50 bg-slate-900 border border-white/10 text-white rounded-2xl px-5 py-4 shadow-2xl flex items-center gap-3 max-w-sm"
          >
            <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
            <span className="text-xs sm:text-sm font-semibold">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ====== PACKAGE DETAIL MODAL ====== */}
      <AnimatePresence>
        {selectedPkg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPkg(null)}
            className="fixed inset-0 bg-primary-dark/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.93, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.93, y: 30, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-100 max-w-2xl w-full max-h-[90vh] overflow-y-auto cursor-default relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPkg(null)}
                className="absolute top-5 right-5 z-20 text-white hover:text-gold p-2 bg-black/40 hover:bg-black/60 rounded-full border border-white/10 transition-colors cursor-pointer border-none"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Cover Image */}
              <div className="relative h-56 shrink-0 bg-cover bg-center" style={{ backgroundImage: `url(${packageDetails[selectedPkg].img})` }}>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                <div className="absolute bottom-5 left-6 text-white">
                  <span className="bg-accent text-white px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase border border-accent/25 tracking-wide">
                    {packageDetails[selectedPkg].tier}
                  </span>
                  <h2 className="font-display font-bold text-2xl mt-2 leading-none text-shadow-md">{packageDetails[selectedPkg].title}</h2>
                  <p className="text-xs text-slate-200/90 font-medium mt-1.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-accent" /> {packageDetails[selectedPkg].location} &nbsp;|&nbsp; <Compass className="w-3.5 h-3.5 text-accent" /> {packageDetails[selectedPkg].duration}
                  </p>
                </div>
              </div>

              {/* Pricing Panel */}
              <div className="p-6 border-b border-slate-100 flex items-center justify-between gap-4 bg-slate-50">
                <div>
                  <span className="text-[11px] text-slate-400 line-through">{packageDetails[selectedPkg].originalPrice}</span>
                  <div className="text-3xl font-black text-primary leading-none mt-0.5">{packageDetails[selectedPkg].price}</div>
                  <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider block mt-1">per person/couple inclusive taxes</span>
                </div>
                <button
                  onClick={() => handleBookNowFromModal(packageDetails[selectedPkg].title)}
                  className="bg-gradient-to-r from-accent to-accent-light text-white font-bold text-xs px-6 py-3.5 rounded-xl hover:shadow-lg hover:shadow-accent/20 hover:scale-102 transition-all border-none cursor-pointer"
                >
                  Confirm Booking Now
                </button>
              </div>

              {/* Grid content inclusions / exclusions */}
              <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-500 fill-emerald-50" /> Inclusions
                  </h4>
                  <ul className="space-y-2">
                    {packageDetails[selectedPkg].includes.map((inc, i) => (
                      <li key={i} className="text-xs font-medium text-slate-600 flex items-start gap-1.5">
                        <span className="text-emerald-500 font-bold">•</span>
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <X className="w-4 h-4 text-rose-500" /> Exclusions
                  </h4>
                  <ul className="space-y-2">
                    {packageDetails[selectedPkg].excludes.map((exc, i) => (
                      <li key={i} className="text-xs font-medium text-slate-600 flex items-start gap-1.5">
                        <span className="text-rose-500 font-bold">•</span>
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Day itineraries */}
              <div className="p-6 border-t border-slate-100">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                  <Route className="w-4 h-4 text-accent" /> Day-Wise Itinerary
                </h4>
                <div className="space-y-4">
                  {packageDetails[selectedPkg].itinerary.map((day, idx) => (
                    <div key={idx} className="flex gap-4 p-4 bg-slate-50 border-l-4 border-accent rounded-xl">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white text-[10px] font-extrabold uppercase shrink-0 text-center line-height-none">
                        Day<br/>{idx + 1}
                      </div>
                      <div className="flex flex-col">
                        <strong className="text-slate-800 text-xs sm:text-sm font-bold">{day.title}</strong>
                        <p className="text-xs text-slate-500 font-medium leading-relaxed mt-1">{day.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ====== DESTINATION MODAL ====== */}
      <AnimatePresence>
        {selectedDest && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDest(null)}
            className="fixed inset-0 bg-primary-dark/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.93, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.93, y: 30, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-100 max-w-lg w-full cursor-default relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedDest(null)}
                className="absolute top-5 right-5 z-20 text-white hover:text-gold p-2 bg-black/40 hover:bg-black/60 rounded-full border border-white/10 transition-colors cursor-pointer border-none"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Cover Image */}
              <div className="relative h-64 shrink-0 bg-cover bg-center" style={{ backgroundImage: `url(${destInfo[selectedDest].img})` }}>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-5 left-6 text-white">
                  <h2 className="font-display font-bold text-3xl text-shadow-md leading-none">{destInfo[selectedDest].name}</h2>
                  <p className="text-xs text-slate-200/90 font-medium mt-2 flex items-center gap-1">
                    <Sparkles className="w-4 h-4 text-gold fill-gold stroke-none animate-pulse-slow" /> Beloved Destination Package
                  </p>
                </div>
              </div>

              {/* Description */}
              <div className="p-6">
                <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed mb-6">
                  {destInfo[selectedDest].desc}
                </p>

                {/* Weather / Best visit info */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-slate-50 rounded-2xl p-4 text-center border border-slate-100">
                    <Sun className="w-5 h-5 text-accent mx-auto mb-2" />
                    <strong className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-1">Best Time to Visit</strong>
                    <span className="text-[11px] text-slate-500 font-medium leading-tight block">{destInfo[selectedDest].best}</span>
                  </div>
                  <div className="bg-slate-50 rounded-2xl p-4 text-center border border-slate-100">
                    <Thermometer className="w-5 h-5 text-primary mx-auto mb-2" />
                    <strong className="text-xs font-bold text-slate-800 uppercase tracking-wider block mb-1">Temperature</strong>
                    <span className="text-[11px] text-slate-500 font-medium leading-tight block">{destInfo[selectedDest].temp}</span>
                  </div>
                </div>

                <div className="text-center">
                  <button
                    onClick={() => handleBookNowFromModal(`${destInfo[selectedDest].name} Tour`)}
                    className="bg-gradient-to-r from-accent to-accent-light text-white font-bold text-xs px-8 py-3.5 rounded-full hover:shadow-lg hover:shadow-accent/25 hover:scale-102 transition-all border-none cursor-pointer flex items-center gap-1.5 mx-auto"
                  >
                    <Compass className="w-4 h-4" /> Explore {destInfo[selectedDest].name} Packages
                  </button>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default App;
