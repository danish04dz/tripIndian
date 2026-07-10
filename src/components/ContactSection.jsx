import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MessageSquare, MapPin, Send, HelpCircle } from 'lucide-react';

const ContactSection = ({ onShowSuccessToast }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      onShowSuccessToast('✅ Message sent! Our team will reach out to you within 24 hours.');
    }, 1500);
  };

  const contactCards = [
    {
      icon: <Phone className="w-6 h-6 text-primary" />,
      title: 'Call Us',
      detail1: '+91 88962 85302',
      detail2: 'Mon - Sat, 9am - 7pm',
      actionText: 'Call Now',
      href: 'tel:+918896285302'
    },
    {
      icon: <Mail className="w-6 h-6 text-primary" />,
      title: 'Email Us',
      detail1: 'info@tripindian.com',
      detail2: 'bookings@tripindian.com',
      actionText: 'Send Email',
      href: 'mailto:info@tripindian.com'
    },
    {
      icon: <MessageSquare className="w-6 h-6 text-primary animate-pulse-slow" />,
      title: 'WhatsApp Support',
      detail1: 'Instant Chat 24/7',
      detail2: '+91 88962 85302',
      actionText: 'Chat Now',
      href: 'https://wa.me/918896285302'
    },
    {
      icon: <MapPin className="w-6 h-6 text-primary" />,
      title: 'Visit Office',
      detail1: 'iThum Tower, First Floor',
      detail2: 'Noida Electronic City, B Block',
      actionText: 'Get Directions',
      href: 'https://maps.google.com/?q=iThum+Tower+Noida+Electronic+City'
    }
  ];

  return (
    <section id="contact" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block bg-primary/5 border border-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
            Get In Touch
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            We're Here to <span className="text-gradient">Help You</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Have questions about customize trips, routes, pricing, or permits? Get in touch with our experts.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-stretch">
          
          {/* Left panel: Info Cards */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {contactCards.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-3xl p-6 border border-slate-100 shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="bg-primary/5 w-12 h-12 rounded-2xl flex items-center justify-center mb-5 shrink-0">
                    {card.icon}
                  </div>
                  <h4 className="font-bold text-slate-900 text-base mb-2">{card.title}</h4>
                  <p className="text-sm font-semibold text-slate-800 leading-tight mb-1">{card.detail1}</p>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed">{card.detail2}</p>
                </div>
                
                <a
                  href={card.href}
                  target={card.href.startsWith('http') ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  className="mt-6 text-xs font-bold text-accent hover:text-accent-dark flex items-center gap-1 group w-max transition-colors"
                >
                  {card.actionText} <i className="fas fa-arrow-right text-[10px] group-hover:translate-x-1 transition-transform"></i>
                </a>
              </motion.div>
            ))}
          </div>

          {/* Right panel: Contact Form */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-100 shadow-xl flex flex-col justify-center">
            <form onSubmit={handleContactSubmit} className="flex flex-col gap-5">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-4">
                <HelpCircle className="w-5 h-5 text-accent" /> Write Us a Message
              </h3>

              <div className="flex flex-col gap-1">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-50 focus:bg-white border border-slate-200 focus:border-primary rounded-xl px-4 py-3 text-xs font-medium text-slate-800 focus:outline-none transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1">
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-slate-50 focus:bg-white border border-slate-200 focus:border-primary rounded-xl px-4 py-3 text-xs font-medium text-slate-800 focus:outline-none transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1">
                <input
                  type="tel"
                  placeholder="Phone Number (Optional)"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-slate-50 focus:bg-white border border-slate-200 focus:border-primary rounded-xl px-4 py-3 text-xs font-medium text-slate-800 focus:outline-none transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1">
                <select
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-slate-50 focus:bg-white border border-slate-200 focus:border-primary rounded-xl px-4 py-3 text-xs font-medium text-slate-600 focus:outline-none transition-colors cursor-pointer"
                >
                  <option value="">Select Subject</option>
                  <option>Package Inquiry</option>
                  <option>Custom Route Travel Planning</option>
                  <option>Booking Confirmation</option>
                  <option>General Query</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <textarea
                  rows="4"
                  required
                  placeholder="Your message..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-slate-50 focus:bg-white border border-slate-200 focus:border-primary rounded-xl px-4 py-3 text-xs font-medium text-slate-800 focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-primary to-primary-light text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primary/20 hover:scale-101 active:scale-99 disabled:opacity-50 transition-all border-none cursor-pointer"
              >
                {loading ? <span>Sending...</span> : <><Send className="w-4 h-4" /> Send Message</>}
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactSection;
