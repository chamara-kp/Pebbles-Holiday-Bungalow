import React from 'react';
import { motion } from 'framer-motion';
import { BedDouble, Bath, Mountain, Car, UtensilsCrossed } from 'lucide-react';
import { HIGHLIGHTS } from '../data/siteData';

const ICONS = [BedDouble, Bath, Mountain, Car, UtensilsCrossed];

export default function Highlights() {
  return (
    <section className="relative z-20 mx-auto -mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="grid grid-cols-2 gap-3 rounded-3xl bg-white p-4 shadow-soft sm:grid-cols-3 sm:gap-4 sm:p-6 lg:grid-cols-5"
      >
        {HIGHLIGHTS.map((item, idx) => {
          const Icon = ICONS[idx];
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, transition: { type: 'spring', stiffness: 280, damping: 18 } }}
              className="flex flex-col items-center rounded-2xl bg-forest-50/70 p-4 text-center transition-colors hover:bg-forest-100/80"
            >
              <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-full bg-forest-800 text-white shadow-sm">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-semibold text-forest-950">{item.label}</h3>
              <p className="mt-0.5 text-xs text-stoneink/70">{item.detail}</p>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
