import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import FleetGallery from './components/FleetGallery';
import TestimonialBand from './components/TestimonialBand';
import HeavyIronGallery from './components/HeavyIronGallery';
import ProcessSection from './components/ProcessSection';
import StickyBar from './components/StickyBar';

export default function HomePage() {
  return (
    <div className="relative grain-overlay">
      <Header />

      <main>
        {/* Hero — macro leather texture, letterspace headline */}
        <HeroSection />

        {/* Fleet Gallery — Light & Mid Jets (masonry, staggered heights) */}
        <FleetGallery />

        {/* Testimonial Band — full-width gradient, italic serif */}
        <TestimonialBand
          quote="We had a term sheet on the table and needed to be in London by morning. Capint had a G550 positioned at Teterboro with three hours' notice. The cabin was sealed, the deal was safe, and we landed ahead of the market open."
          author="Marcus Threlkeld"
          role="Managing Partner · Meridian Capital"
          detail="New York → London · Same-Day · Sealed Cabin"
        />

        {/* Heavy Iron Gallery — Ultra long-range, larger masonry tiles */}
        <HeavyIronGallery />

        {/* Second testimonial — touring context */}
        <TestimonialBand
          quote="Twelve cities in eighteen days, zero commercial exposure, and the catering was right every single time. Capint doesn't just find a plane — they understand what's at stake when the artist can't be seen at an airport."
          author="Priya Nair"
          role="Tour Director · Meridian Artist Management"
          detail="North America Festival Circuit · 12 Legs"
        />

        {/* Process Section — asymmetric 3-panel, dark navy */}
        <ProcessSection />
      </main>

      <Footer />

      {/* Sticky bottom CTA bar */}
      <StickyBar />
    </div>
  );
}