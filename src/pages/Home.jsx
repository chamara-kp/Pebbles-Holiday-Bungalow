import React from 'react';
import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import Highlights from '../components/Highlights.jsx';
import BungalowShowcase from '../components/BungalowShowcase.jsx';
import Gallery from '../components/Gallery.jsx';
import Attractions from '../components/Attractions.jsx';
import Reviews from '../components/Reviews.jsx';
import ContactSection from '../components/ContactSection.jsx';
import Footer from '../components/Footer.jsx';
import WhatsAppFloat from '../components/WhatsAppFloat.jsx';

export default function Home() {
  return (
    <div className="min-h-screen bg-mist font-poppins text-stoneink">
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <BungalowShowcase />
        <Gallery />
        <Attractions />
        <Reviews />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
