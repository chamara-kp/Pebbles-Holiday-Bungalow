import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ExternalLink } from 'lucide-react';
import sunnyGarden from '../assets/exterior-sunny-garden.png';
import livingLoft from '../assets/living-loft.png';
import { BOOKING_COM_URL } from '../data/siteData';

const FEATURES = [
  '3 spacious, comfortable bedrooms ideal for families & groups',
  '2 clean, modern bathrooms with contemporary fittings',
  'Fully equipped kitchen for effortless self-catering stays',
  'Double-height timber-ceiling living lounge & mezzanine balcony',
  'Lush private lawn with serene mountain & garden views',
  'Free private on-site parking for multiple vehicles'
];

export default function BungalowShowcase() {
  return (
    <section id="bungalow" className="py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="overflow-hidden rounded-3xl shadow-card">
            <img
              src={sunnyGarden}
              alt="Pebbles Holiday Bungalow garden and exterior"
              className="h-[340px] w-full object-cover transition-transform duration-1000 ease-out hover:scale-105 sm:h-[420px]"
            />
          </div>
          <div className="animate-float-slow mt-4 overflow-hidden rounded-2xl border-4 border-white shadow-card sm:absolute sm:-bottom-8 sm:-right-6 sm:mt-0 sm:w-56">
            <img
              src={livingLoft}
              alt="Timber ceiling loft lounge"
              className="h-44 w-full object-cover sm:h-40"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:pl-6"
        >
          <span className="inline-block rounded-full bg-forest-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-forest-800">
            The Bungalow
          </span>
          <h2 className="mt-3 text-3xl font-bold text-forest-950 sm:text-4xl">
            Nature, Comfort & Space for Everyone
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-stoneink/80 sm:text-base">
            Tucked away on Hospital Road in Wewathenna, Bandarawela, Pebbles Holiday
            Bungalow combines rustic stone charm with warm family hospitality. Whether
            you are planning a weekend escape from the city or a longer hill-country
            holiday, you will have the entire space to relax together.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-1">
            {FEATURES.map((feat, idx) => (
              <motion.li
                key={feat}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-start gap-3 text-sm text-stoneink"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-moss-500" />
                <span>{feat}</span>
              </motion.li>
            ))}
          </ul>

          <div className="mt-8">
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href={BOOKING_COM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-forest-800 px-7 py-3.5 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-forest-900"
            >
              Check Availability on Booking.com
              <ExternalLink className="h-4 w-4" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
