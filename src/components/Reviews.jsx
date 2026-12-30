import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { Star, Quote } from 'lucide-react';
import { FALLBACK_REVIEWS } from '../data/siteData';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function Reviews() {
  const [reviews, setReviews] = useState(FALLBACK_REVIEWS);

  useEffect(() => {
    let mounted = true;
    axios
      .get(`${API_URL}/reviews`)
      .then((res) => {
        if (mounted && Array.isArray(res.data) && res.data.length > 0) {
          setReviews(res.data);
        }
      })
      .catch(() => {
        // Gracefully keep fallback reviews when backend is offline
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section id="reviews" className="bg-forest-900 py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sunwarm-400">
            Guest Stories
          </span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Loved by Families & Travellers
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {reviews.slice(0, 3).map((rev, idx) => (
            <motion.div
              key={rev._id || idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex gap-1 text-sunwarm-400">
                    {Array.from({ length: rev.rating || 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-white/20" />
                </div>
                <p className="text-sm leading-relaxed text-white/90">“{rev.comment}”</p>
              </div>
              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="text-sm font-semibold text-white">{rev.guestName}</p>
                <p className="text-xs text-white/60">
                  {rev.location} • {rev.stayType || 'Guest'}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
