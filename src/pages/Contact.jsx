import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.message) return;

    setShowSuccess(true);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      message: ''
    });
  };

  return (
    <div className="py-16 px-6 max-w-6xl mx-auto min-h-[85vh] text-left">

      {/* Page Title */}
      <h2 className="font-display text-4xl md:text-5xl font-black uppercase text-theme-text text-center mb-20 tracking-wider">
        CONTACT & SUPPORT
      </h2>

      {/* Grid: 2 columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">

        {/* Left Column: Get In Touch details */}
        <div className="space-y-10">
          <h3 className="font-display font-black text-xl md:text-2xl uppercase tracking-wider text-theme-text">
            GET IN TOUCH
          </h3>

          <div className="space-y-8 text-xs md:text-sm font-light leading-relaxed">

            {/* Customer Care */}
            <div className="space-y-2">
              <h4 className="font-display font-bold uppercase tracking-widest text-theme-text text-[10px] md:text-xs">
                CUSTOMER CARE
              </h4>
              <p className="text-theme-muted">
                <a href="mailto:ravindu@rushclothing.com" className="hover:text-gold transition-colors font-medium">ravindu@rushclothing.com</a>
              </p>
              <p className="text-theme-text font-bold">
                +94 (78) 844-6766
              </p>
              <p className="text-theme-muted text-[10px] tracking-wider uppercase">
                Mon-Fri: 9am - 6pm IST
              </p>
            </div>

            {/* Press Inquiries */}
            <div className="space-y-2">
              <h4 className="font-display font-bold uppercase tracking-widest text-theme-text text-[10px] md:text-xs">
                PRESS INQUIRIES
              </h4>
              <p className="text-theme-muted">
                <a href="mailto:ravindu@rushclothing.com" className="hover:text-gold transition-colors font-medium">ravindu@rushclothing.com</a>
              </p>
            </div>

            {/* Headquarters */}
            <div className="space-y-2">
              <h4 className="font-display font-bold uppercase tracking-widest text-theme-text text-[10px] md:text-xs">
                HEADQUARTERS
              </h4>
              <p className="text-theme-muted leading-loose font-medium">
                135 ALAWWA <br />
                KURUNEGALA <br />
                Sri Lanka
              </p>
            </div>

          </div>
        </div>

        {/* Right Column: Send A Message form */}
        <div className="space-y-10">
          <h3 className="font-display font-black text-xl md:text-2xl uppercase tracking-wider text-theme-text">
            SEND A MESSAGE
          </h3>

          <form onSubmit={handleSubmit} className="space-y-6 text-xs md:text-sm">
            {/* First and Last Name */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-theme-text block mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  required
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="w-full bg-transparent border-b border-theme-border py-2 text-theme-text placeholder-gray-600 focus:outline-none focus:border-gold transition-colors"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-theme-text block mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  required
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="w-full bg-transparent border-b border-theme-border py-2 text-theme-text placeholder-gray-600 focus:outline-none focus:border-gold transition-colors"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-theme-text block mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                className="w-full bg-transparent border-b border-theme-border py-2 text-theme-text placeholder-gray-600 focus:outline-none focus:border-gold transition-colors"
              />
            </div>

            {/* Message */}
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-theme-text block mb-2">
                Message
              </label>
              <textarea
                name="message"
                required
                rows="4"
                value={formData.message}
                onChange={handleInputChange}
                className="w-full bg-transparent border-b border-theme-border py-2 text-theme-text placeholder-gray-600 focus:outline-none focus:border-gold transition-colors resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full py-4.5 bg-theme-text text-theme-bg font-extrabold uppercase tracking-[0.25em] text-xs transition-colors duration-300 rounded cursor-pointer hover:bg-gold hover:text-black shadow-lg"
              >
                SEND MESSAGE
              </button>
            </div>
          </form>
        </div>

      </div>

      {/* Success Modal Notification */}
      <AnimatePresence>
        {showSuccess && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSuccess(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Popup Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-sm bg-theme-bg border border-theme-border rounded-xl p-8 shadow-2xl z-10 text-center space-y-4"
            >
              <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold flex items-center justify-center text-gold mx-auto text-lg font-bold">
                ✓
              </div>
              <h3 className="font-display font-bold text-theme-text text-lg tracking-wide uppercase">
                MESSAGE SENT
              </h3>
              <p className="text-theme-muted text-xs leading-relaxed">
                Thank you for contacting us. A RUSH concierge representative will get in touch with you shortly.
              </p>
              <button
                onClick={() => setShowSuccess(false)}
                className="px-6 py-2 bg-theme-text text-theme-bg hover:bg-gold hover:text-black font-bold uppercase tracking-wider text-[10px] rounded transition-all cursor-pointer"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
