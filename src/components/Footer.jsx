import React from 'react';
import { ExternalLink } from 'lucide-react';
import logo from '../assets/logo.png';
import { BOOKING_COM_URL } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="bg-forest-950 text-white/80">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="inline-flex rounded-2xl bg-white/95 p-2.5 shadow-sm">
            <img src={logo} alt="Pebbles Holiday Bungalow" className="h-10 w-auto object-contain" />
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
            Your peaceful home away from home in Bandarawela, Sri Lanka — ideal for
            families and groups seeking mountain views and comfort.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-sunwarm-400">
            Quick Links
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href="#home" className="transition hover:text-white">Home</a></li>
            <li><a href="#bungalow" className="transition hover:text-white">The Bungalow</a></li>
            <li><a href="#gallery" className="transition hover:text-white">Photo Gallery</a></li>
            <li><a href="#attractions" className="transition hover:text-white">Nearby Attractions</a></li>
            <li><a href="#contact" className="transition hover:text-white">Location & Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-sunwarm-400">
            Reservations
          </h4>
          <p className="mt-4 text-sm text-white/70">
            58/2 Hospital Road, Wewathenna,<br />
            Bandarawela 90100, Sri Lanka
          </p>
          <a
            href={BOOKING_COM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-sunwarm-500 px-5 py-2.5 text-sm font-semibold text-forest-950 transition hover:bg-sunwarm-400"
          >
            Book on Booking.com
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-white/55 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Pebbles Holiday Bungalow. All rights reserved.</p>
          <p>
            Website by <span className="font-semibold text-sunwarm-400">Celos Digital</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
