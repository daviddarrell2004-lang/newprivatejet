'use client';

import React, { useEffect, useRef } from 'react';
import FleetCard from './FleetCard';

const heavyJets = [
{
  name: 'Gulfstream G650ER',
  category: 'Ultra Long Range',
  range: '7,500 nm',
  passengers: 19,
  hourlyRate: '$12,400',
  available: true,
  imageUrl: "https://img.rocket.new/generatedImages/rocket_gen_img_136769ef1-1772251093849.png",
  imageAlt: 'Gulfstream G650ER forward cabin with 16 fully-flat seats in herringbone configuration and panoramic oval windows',
  heightClass: 'h-[30rem]'
},
{
  name: 'Bombardier Global 7500',
  category: 'Heavy Jet',
  range: '7,700 nm',
  passengers: 19,
  hourlyRate: '$13,200',
  available: false,
  availableIn: 'In 6 hrs',
  imageUrl: "https://img.rocket.new/generatedImages/rocket_gen_img_1b10fd6ef-1772251094650.png",
  imageAlt: 'Bombardier Global 7500 four living spaces cabin showing master suite with stand-up shower and dedicated crew rest',
  heightClass: 'h-[26rem]'
},
{
  name: 'Dassault Falcon 8X',
  category: 'Ultra Long Range',
  range: '6,450 nm',
  passengers: 14,
  hourlyRate: '$10,800',
  available: true,
  imageUrl: "https://img.rocket.new/generatedImages/rocket_gen_img_13f334f1c-1772251093087.png",
  imageAlt: 'Dassault Falcon 8X aft lounge area with cream leather divans and burl wood accent panels',
  heightClass: 'h-[34rem]'
},
{
  name: 'Gulfstream G550',
  category: 'Large Cabin',
  range: '6,750 nm',
  passengers: 16,
  hourlyRate: '$10,200',
  available: true,
  imageUrl: "https://img.rocket.new/generatedImages/rocket_gen_img_173e8774e-1772251092354.png",
  imageAlt: 'Gulfstream G550 mid-cabin club four configuration with champagne leather and dark walnut veneer',
  heightClass: 'h-[28rem]'
}];


const HeavyIronGallery: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-up-in');
            (entry.target as HTMLElement).style.opacity = '1';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    const items = sectionRef.current?.querySelectorAll('.animate-on-scroll');
    items?.forEach((item) => {
      (item as HTMLElement).style.opacity = '0';
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-6 md:px-10 bg-stratosphere">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="mb-16 animate-on-scroll">
          <div className="flex items-end justify-between flex-wrap gap-6">
            <div>
              <span className="text-amber text-[9px] tracking-[0.5em] uppercase font-medium mb-4 block">
                Tier II · Heavy Iron
              </span>
              <h2 className="font-display italic text-navy text-4xl md:text-6xl font-light leading-tight">
                Ultra Long Range
              </h2>
            </div>
            <p className="text-navy/45 text-sm leading-relaxed max-w-xs font-light">
              Atlantic crossings. Board retreats over open ocean. Twelve seats sealed from the world.
            </p>
          </div>
          <div className="rose-divider mt-8" />
        </div>

        {/* Masonry — larger tiles */}
        <div className="masonry-grid">
          {heavyJets.map((jet, i) =>
          <div key={jet.name} className={`animate-on-scroll stagger-${Math.min(i + 1, 4)}`}>
              <FleetCard {...jet} />
            </div>
          )}
        </div>
      </div>
    </section>);

};

export default HeavyIronGallery;