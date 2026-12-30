import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Clock } from 'lucide-react';
import { ATTRACTIONS } from '../data/siteData';

export default function Attractions() {
  return (
    <section id="attractions" className="bg-mist py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-forest-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-forest-800">
            Explore Nearby
          </span>
          <h2 className="mt-3 text-3xl font-bold text-forest-950 sm:text-4xl">
            Discover Bandarawela & Beyond
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-stoneink/75 sm:text-base">
            Ideally situated for peaceful rest while keeping Sri Lanka’s most loved hill-country sights close by.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ATTRACTIONS.map((spot, idx) => (
            <motion.div
              key={spot.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="rounded-2xl border border-forest-100 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-forest-50 text-forest-800">
                <Compass className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-forest-950">{spot.title}</h3>
              <div className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-skyhill-600">
                <Clock className="h-3.5 w-3.5" />
                {spot.distance}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-stoneink/75">
                {spot.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
