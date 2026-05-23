'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

const HeroSection: React.FC = () => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Staggered entrance
    const timeline = [
    { el: overlayRef.current, delay: 200 },
    { el: headlineRef.current, delay: 600 },
    { el: subRef.current, delay: 900 },
    { el: ctaRef.current, delay: 1100 }];


    timeline.forEach(({ el, delay }) => {
      if (!el) return;
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      setTimeout(() => {
        if (!el) return;
        el.style.transition = 'opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1), transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)';
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, delay);
    });
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Background photo — macro leather interior */}
      <div className="absolute inset-0 z-0">
        <AppImage
          src="https://img.rocket.new/generatedImages/rocket_gen_img_1ee762320-1772251093987.png"
          alt="Macro close-up of stitched cream leather jet interior armrest with brushed metal seatbelt clasp catching cabin light"
          fill
          className="object-cover object-center"
          priority />
        
        {/* Deep layered overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/40 to-navy/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/50 via-transparent to-navy/30" />
      </div>

      {/* Grain texture */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px'
        }} />
      

      {/* Vertical text — left edge */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 z-10 hidden lg:block">
        <span className="vertical-text text-stratosphere/25 text-[9px] font-medium tracking-[0.5em]">
          PRIVATE AVIATION · EXACT AIRCRAFT
        </span>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col justify-center min-h-screen px-8 md:px-16 lg:px-24 max-w-7xl mx-auto w-full">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div ref={subRef} className="mb-8">
            <span className="hero-sub text-amber/90 tracking-[0.35em]">
Capint · Bespoke Aviation Brokerage
            </span>
          </div>

          {/* Headline */}
          <div ref={headlineRef}>
            <h1 className="hero-headline text-stratosphere mb-2">
              The seat is ready.
            </h1>
            <h1 className="hero-headline text-stratosphere/80 mb-10">
              Name the city.
            </h1>
          </div>

          {/* Rose-gold divider */}
          <div ref={overlayRef} className="mb-10">
            <div className="rose-divider w-32" />
          </div>

          {/* Sub copy */}
          <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <p className="text-stratosphere/55 text-sm leading-relaxed max-w-sm font-light">
              Matched to the exact aircraft. Available today.
              Sealed cabin, no commercial exposure.
            </p>
            <div className="flex gap-3 sm:ml-8 flex-shrink-0">
              <a
                href="#fleet"
                className="btn-amber px-7 py-3.5 text-xs font-semibold tracking-widest uppercase">
                
                View Fleet
              </a>
              <a
                href="#process"
                className="btn-ghost px-7 py-3.5 text-xs font-semibold tracking-widest uppercase">
                
                How It Works
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3">
        <span className="text-stratosphere/30 text-[9px] tracking-[0.5em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-stratosphere/15 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-amber scroll-line" />
        </div>
      </div>

      {/* Bottom-left: Live availability indicator */}
      <div className="absolute bottom-10 left-8 md:left-16 z-10 hidden md:flex items-center gap-3">
        <span className="w-1.5 h-1.5 rounded-full bg-amber badge-pulse" />
        <span className="text-stratosphere/40 text-[9px] tracking-[0.3em] uppercase">
          14 Aircraft Available Now
        </span>
      </div>
    </section>);

};

export default HeroSection;