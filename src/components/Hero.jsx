import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { MapPin, ExternalLink, ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES, BOOKING_COM_URL } from '../data/siteData';

const SLIDE_DURATION = 6500;

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });

  // Smooth parallax push on scroll
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [paused]);

  const goPrev = () => setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNext = () => setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);

  const slide = HERO_SLIDES[current];

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative flex min-h-[94vh] items-center justify-center overflow-hidden pt-20"
    >
      {/* Moving Ken Burns background slideshow with parallax */}
      <motion.div
        style={{ y: bgParallaxY }}
        className="absolute inset-0 h-[115%] -top-[5%] w-full"
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{
              opacity: 1,
              scale: 1.14,
              x: current % 2 === 0 ? [0, -18] : [-18, 0]
            }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.4, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 7.5, ease: 'linear' },
              x: { duration: 7.5, ease: 'linear' }
            }}
            className="absolute inset-0 bg-cover bg-center will-change-transform"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
        </AnimatePresence>
      </motion.div>

      {/* Rich nature gradient scrim for crisp readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-forest-950/65 via-forest-950/45 to-forest-950/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-950/35 via-transparent to-forest-950/35" />

      {/* Prev / Next arrows on desktop */}
      <button
        onClick={goPrev}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border border-white/25 bg-forest-950/35 p-3 text-white backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-forest-950/60 md:flex"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={goNext}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 rounded-full border border-white/25 bg-forest-950/35 p-3 text-white backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-forest-950/60 md:flex"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Hero Foreground Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto max-w-5xl px-4 py-16 text-center text-white sm:px-6 lg:px-8"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -16, filter: 'blur(4px)' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium tracking-wide text-sunwarm-400 backdrop-blur-md sm:text-sm">
              <MapPin className="h-4 w-4" />
              {slide.tag} • Bandarawela, Sri Lanka
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight drop-shadow-sm sm:text-5xl lg:text-6xl">
              {slide.titleLine1}{' '}
              <span className="text-sunwarm-400">{slide.titleHighlight}</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base font-light text-white/90 sm:text-lg">
              {slide.subtitle}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <motion.a
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            href={BOOKING_COM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-sunwarm-500 px-8 py-3.5 text-sm font-semibold text-forest-950 shadow-lg transition-colors hover:bg-sunwarm-400 sm:w-auto sm:text-base"
          >
            Reserve on Booking.com
            <ExternalLink className="h-4 w-4" />
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            href="#bungalow"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-8 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20 sm:w-auto sm:text-base"
          >
            Explore the Bungalow
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </motion.a>
        </motion.div>

        {/* Slide Progress Dots */}
        <div className="mt-12 flex items-center justify-center gap-2.5">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className="group relative h-2 overflow-hidden rounded-full bg-white/30 transition-all duration-300"
              style={{ width: idx === current ? '44px' : '12px' }}
            >
              {idx === current && !paused && (
                <span
                  key={`prog-${current}`}
                  className="animate-hero-progress block h-full rounded-full bg-sunwarm-400"
                />
              )}
              {idx === current && paused && (
                <span className="block h-full w-full rounded-full bg-sunwarm-400" />
              )}
            </button>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
