import React from 'react';
import { Shield, Truck, Sparkles, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

const PERKS = [
  {
    icon: Sparkles,
    title: 'Premium Materials',
    description: 'We source the finest heavyweight cottons and tech-fabrics to deliver unmatched structural fits and enduring comfort.'
  },
  {
    icon: Truck,
    title: 'Island-wide Delivery',
    description: 'Lightning-fast delivery across Sri Lanka. Secure packaging to ensure your garments arrive in pristine showroom condition.'
  },
  {
    icon: Shield,
    title: 'COD & Safe Payments',
    description: 'We support Cash on Delivery (COD) and direct bank transfer slips for convenient and secure shopping.'
  },
  {
    icon: RefreshCw,
    title: 'Seamless Exchange',
    description: 'Not the perfect fit? Enjoy a simple 7-day size exchange policy on unworn garments with tags attached.'
  }
];

export default function Perks() {
  return (
    <section id="perks" className="py-24 px-6 max-w-7xl mx-auto relative border-t border-theme-border">
      {/* Background radial highlight */}
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-neutral-800/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <div className="text-center mb-16">
        <span className="text-[10px] tracking-[0.5em] text-gold uppercase font-bold block mb-3">
          The RUSH Standard
        </span>
        <h2 className="font-display text-3xl md:text-5xl font-black uppercase text-theme-text tracking-wide">
          WHY CHOOSE US
        </h2>
      </div>

      {/* Perks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {PERKS.map((perk, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            className="p-8 rounded-2xl glass-panel-light border border-theme-border hover:border-gold/20 transition-all duration-500 group"
          >
            {/* Icon */}
            <div className="w-12 h-12 rounded-full bg-theme-bg border border-theme-border flex items-center justify-center mb-6 group-hover:bg-gold group-hover:text-black group-hover:border-gold transition-all duration-300">
              <perk.icon className="w-5 h-5 text-theme-muted group-hover:text-black transition-colors" />
            </div>

            {/* Title */}
            <h3 className="font-display font-bold text-lg text-theme-text mb-3 tracking-wide group-hover:text-gold transition-colors duration-300">
              {perk.title}
            </h3>

            {/* Description */}
            <p className="text-theme-muted text-xs font-light leading-relaxed">
              {perk.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
