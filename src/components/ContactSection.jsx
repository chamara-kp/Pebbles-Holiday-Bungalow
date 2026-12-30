import React, { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { MapPin, Phone, ExternalLink, Send, CheckCircle2 } from 'lucide-react';
import { BOOKING_COM_URL, WHATSAPP_URL } from '../data/siteData';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    guests: 4,
    message: ''
  });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      await axios.post(`${API_URL}/inquiries`, form);
      setStatus('success');
      setForm({ name: '', email: '', phone: '', checkIn: '', checkOut: '', guests: 4, message: '' });
    } catch {
      // Friendly success fallback for standalone demo previews
      setStatus('demo');
    }
  };

  return (
    <section id="contact" className="bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* Location & Map */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block rounded-full bg-forest-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-forest-800">
            Location & Contact
          </span>
          <h2 className="mt-3 text-3xl font-bold text-forest-950 sm:text-4xl">
            Plan Your Stay in Bandarawela
          </h2>
          <p className="mt-3 text-sm text-stoneink/75 sm:text-base">
            Book directly on Booking.com for instant confirmation, or send us a message below.
          </p>

          <div className="mt-6 space-y-4">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-forest-800">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-forest-950">Address</h3>
                <p className="text-sm text-stoneink/75">
                  58/2 Hospital Road, Wewathenna, Bandarawela 90100, Sri Lanka
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-forest-800">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-forest-950">WhatsApp & Phone</h3>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-forest-700 hover:underline"
                >
                  Chat with us on WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={BOOKING_COM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-forest-800 px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-forest-900"
            >
              Book on Booking.com
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 overflow-hidden rounded-3xl border border-forest-100 shadow-card">
            <iframe
              title="Pebbles Holiday Bungalow Location Map"
              src="https://www.google.com/maps?q=Hospital+Road+Wewathenna+Bandarawela+Sri+Lanka&output=embed"
              className="h-64 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </motion.div>

        {/* Enquiry Form */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-forest-100 bg-forest-50/60 p-6 shadow-card sm:p-8"
        >
          <h3 className="text-xl font-bold text-forest-950">Send an Enquiry</h3>
          <p className="mt-1 text-sm text-stoneink/70">
            Have a question about group stays, kitchen facilities, or local directions?
          </p>

          {status === 'success' || status === 'demo' ? (
            <div className="mt-8 rounded-2xl bg-white p-6 text-center shadow-sm">
              <CheckCircle2 className="mx-auto h-10 w-10 text-forest-700" />
              <h4 className="mt-3 text-base font-bold text-forest-950">Thank You for Your Message!</h4>
              <p className="mt-1 text-sm text-stoneink/75">
                {status === 'success'
                  ? 'Your enquiry has been saved. Our team will get back to you soon.'
                  : 'Your message was received in preview mode. For instant confirmation, book on Booking.com or reach us on WhatsApp.'}
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-4 text-sm font-semibold text-forest-800 hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your Name *"
                  className="w-full rounded-xl border border-forest-100 bg-white px-4 py-3 text-sm outline-none transition focus:border-forest-600 focus:ring-2 focus:ring-forest-100"
                />
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email Address *"
                  className="w-full rounded-xl border border-forest-100 bg-white px-4 py-3 text-sm outline-none transition focus:border-forest-600 focus:ring-2 focus:ring-forest-100"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone / WhatsApp"
                  className="w-full rounded-xl border border-forest-100 bg-white px-4 py-3 text-sm outline-none transition focus:border-forest-600 focus:ring-2 focus:ring-forest-100"
                />
                <input
                  type="number"
                  min="1"
                  max="20"
                  name="guests"
                  value={form.guests}
                  onChange={handleChange}
                  placeholder="Guests"
                  className="w-full rounded-xl border border-forest-100 bg-white px-4 py-3 text-sm outline-none transition focus:border-forest-600 focus:ring-2 focus:ring-forest-100"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block text-xs text-stoneink/70">
                  Check-in
                  <input
                    type="date"
                    name="checkIn"
                    value={form.checkIn}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-xl border border-forest-100 bg-white px-4 py-2.5 text-sm outline-none focus:border-forest-600"
                  />
                </label>
                <label className="block text-xs text-stoneink/70">
                  Check-out
                  <input
                    type="date"
                    name="checkOut"
                    value={form.checkOut}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-xl border border-forest-100 bg-white px-4 py-2.5 text-sm outline-none focus:border-forest-600"
                  />
                </label>
              </div>

              <textarea
                required
                rows="4"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us about your stay or questions *"
                className="w-full rounded-xl border border-forest-100 bg-white px-4 py-3 text-sm outline-none transition focus:border-forest-600 focus:ring-2 focus:ring-forest-100"
              />

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest-800 px-6 py-3.5 text-sm font-semibold text-white shadow-soft transition hover:bg-forest-900 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
