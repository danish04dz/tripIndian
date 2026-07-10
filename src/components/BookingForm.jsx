import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, User, Phone, Mail, MapPin, Compass, Calendar, Users, MessageSquare, ShieldCheck, Check } from 'lucide-react';

const BookingForm = ({ onShowSuccessToast }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    destination: '',
    tripType: '',
    packageTier: '',
    date: '',
    persons: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setFormData({
        name: '',
        phone: '',
        email: '',
        destination: '',
        tripType: '',
        packageTier: '',
        date: '',
        persons: '',
        message: ''
      });
      onShowSuccessToast('🎉 Booking inquiry submitted! Our specialist will call you within 2 hours.');
    }, 1800);
  };

  return (
    <section id="booking" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-primary-dark via-primary to-primary-light rounded-3xl overflow-hidden shadow-2xl border border-white/5 flex flex-col lg:flex-row items-stretch">
          
          {/* Left panel: Info */}
          <div className="lg:w-2/5 p-8 sm:p-12 text-white flex flex-col justify-between relative overflow-hidden bg-primary-dark">
            {/* Ambient background glow */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <span className="inline-block bg-white/10 backdrop-blur-md border border-white/15 text-gold text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
                Plan Your Trip
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight mb-4">
                Start Your <span className="text-gradient">Dream Journey</span> Today
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8">
                Fill out this quick form. Our expert holiday advisor will analyze your choices and contact you with a customized day-by-day itinerary.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5 text-accent" />
                  </div>
                  <span className="text-sm font-medium text-slate-200">Free Expert Travel Consultation</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5 text-accent" />
                  </div>
                  <span className="text-sm font-medium text-slate-200">Flexible Custom Iterations</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5 text-accent" />
                  </div>
                  <span className="text-sm font-medium text-slate-200">Zero Agency Booking Charges</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5 text-accent" />
                  </div>
                  <span className="text-sm font-medium text-slate-200">24/7 Support Guarding Your Holiday</span>
                </div>
              </div>
            </div>

            <div className="mt-12 relative z-10 select-none hidden lg:block">
              <img
                src="/images/group_trip.png"
                alt="Happy Travelers"
                className="w-full h-40 object-cover rounded-2xl border border-white/10 shadow-lg"
              />
            </div>
          </div>

          {/* Right panel: Form */}
          <div className="lg:w-3/5 p-8 sm:p-12 bg-white flex flex-col justify-center">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-4">
                <Compass className="w-5 h-5 text-accent" /> Submit Your Inquiry
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-accent" /> Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 focus:border-primary rounded-xl px-4 py-3 text-sm font-medium text-slate-800 focus:outline-none transition-colors"
                  />
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-accent" /> Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 XXXXX XXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 focus:border-primary rounded-xl px-4 py-3 text-sm font-medium text-slate-800 focus:outline-none transition-colors"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-accent" /> Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 focus:border-primary rounded-xl px-4 py-3 text-sm font-medium text-slate-800 focus:outline-none transition-colors"
                  />
                </div>

                {/* Destination */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-accent" /> Destination *
                  </label>
                  <select
                    required
                    value={formData.destination}
                    onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                    className="w-full bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 focus:border-primary rounded-xl px-4 py-3.5 text-sm font-medium text-slate-800 focus:outline-none transition-colors cursor-pointer"
                  >
                    <option value="">Select Destination</option>
                    <option>Kashmir</option>
                    <option>Goa</option>
                    <option>Darjeeling</option>
                    <option>Andaman</option>
                    <option>Shimla</option>
                    <option>Manali</option>
                    <option>Multiple Cities</option>
                  </select>
                </div>

                {/* Trip Type */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                    <Compass className="w-3.5 h-3.5 text-accent" /> Trip Type *
                  </label>
                  <select
                    required
                    value={formData.tripType}
                    onChange={(e) => setFormData({ ...formData, tripType: e.target.value })}
                    className="w-full bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 focus:border-primary rounded-xl px-4 py-3.5 text-sm font-medium text-slate-800 focus:outline-none transition-colors cursor-pointer"
                  >
                    <option value="">Select Category</option>
                    <option>Adventure Trip</option>
                    <option>Honeymoon Special</option>
                    <option>Group Tour</option>
                    <option>Family Vacation</option>
                    <option>Solo Journey</option>
                  </select>
                </div>

                {/* Package Tier */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-accent" /> Package Tier
                  </label>
                  <select
                    value={formData.packageTier}
                    onChange={(e) => setFormData({ ...formData, packageTier: e.target.value })}
                    className="w-full bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 focus:border-primary rounded-xl px-4 py-3.5 text-sm font-medium text-slate-800 focus:outline-none transition-colors cursor-pointer"
                  >
                    <option value="">Select Tier (Optional)</option>
                    <option>Normal Tier</option>
                    <option>Deluxe Tier</option>
                    <option>Premium Tier</option>
                  </select>
                </div>

                {/* Travel Date */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-accent" /> Travel Date *
                  </label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 focus:border-primary rounded-xl px-4 py-3 text-sm font-medium text-slate-800 focus:outline-none transition-colors cursor-pointer"
                  />
                </div>

                {/* Travelers */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-accent" /> Number of Persons *
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    max="50"
                    placeholder="e.g. 2"
                    value={formData.persons}
                    onChange={(e) => setFormData({ ...formData, persons: e.target.value })}
                    className="w-full bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 focus:border-primary rounded-xl px-4 py-3 text-sm font-medium text-slate-800 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5 text-accent" /> Special Requirements
                </label>
                <textarea
                  rows="3"
                  placeholder="Any accessibility requirements, meal preferences, flight schedule details..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 focus:border-primary rounded-xl px-4 py-3 text-sm font-medium text-slate-800 focus:outline-none transition-colors resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-primary to-primary-light text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primary/20 hover:scale-101 active:scale-99 disabled:opacity-50 transition-all border-none cursor-pointer"
              >
                {loading ? (
                  <span>Submitting...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Send Booking Inquiry
                  </>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BookingForm;
