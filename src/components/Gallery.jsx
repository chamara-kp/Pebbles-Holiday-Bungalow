import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/siteData';

const CATEGORIES = ['All', 'Exterior & Views', 'Bedrooms', 'Living & Dining', 'Bathrooms'];

export default function Gallery() {
  const [activeCat, setActiveCat] = useState('All');
  const [selected, setSelected] = useState(null);

  const filtered =
    activeCat === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCat);

  return (
    <section id="gallery" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-forest-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-forest-800">
            Photo Gallery
          </span>
          <h2 className="mt-3 text-3xl font-bold text-forest-950 sm:text-4xl">
            Step Inside Pebbles Holiday Bungalow
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-stoneink/75 sm:text-base">
            Explore our misty mountain exterior, sunny garden, bedrooms, lounges, and evening dining space.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                activeCat === cat
                  ? 'bg-forest-800 text-white shadow-sm'
                  : 'bg-forest-50 text-stoneink hover:bg-forest-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Responsive Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35 }}
                onClick={() => setSelected(item)}
                className="group relative cursor-pointer overflow-hidden rounded-2xl bg-forest-950 shadow-card"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:opacity-85"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-forest-950/85 via-transparent to-transparent p-4 opacity-95 transition-opacity">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-sunwarm-400">
                    {item.category}
                  </span>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                    <ZoomIn className="h-4 w-4 text-white/80 opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-forest-950/90 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 z-10 rounded-full bg-forest-950/70 p-2 text-white transition hover:bg-forest-950"
                aria-label="Close image preview"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={selected.image}
                alt={selected.title}
                className="max-h-[72vh] w-full object-contain bg-forest-950"
              />
              <div className="p-5 sm:p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-moss-500">
                  {selected.category}
                </span>
                <h3 className="mt-1 text-lg font-bold text-forest-950">{selected.title}</h3>
                <p className="mt-1 text-sm text-stoneink/75">{selected.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
