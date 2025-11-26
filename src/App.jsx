import React, { useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import FeaturedCollections from './components/sections/FeaturedCollections';
import BestSellers from './components/sections/BestSellers';
import BrandStory from './components/sections/BrandStory';
import TrustBadges from './components/sections/TrustBadges';
import OffersBanner from './components/sections/OffersBanner';
import ShopByOccasion from './components/sections/ShopByOccasion';
import ContactStore from './components/sections/ContactStore';
import Footer from './components/layout/Footer';

function App() {
  // Smooth scroll for anchor links
  useEffect(() => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth'
          });
        } else if (targetId === '') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });
  }, []);

  return (
    <div className="bg-ivory min-h-screen selection:bg-gold-DEFAULT selection:text-white overflow-x-hidden">
      <OffersBanner />
      <Navbar />
      <main>
        <Hero />
        <FeaturedCollections />
        <BestSellers />
        <BrandStory />
        <TrustBadges />
        <ShopByOccasion />
        <ContactStore />
      </main>
      <Footer />
    </div>
  );
}

export default App;
