'use client';

import React, { useEffect, useRef } from 'react';
import FleetCard from './FleetCard';

const lightJets = [
{
  name: 'Phenom 300E',
  category: 'Light Jet',
  range: '2,010 nm',
  passengers: 7,
  hourlyRate: '$4,200',
  available: true,
  imageUrl: "https://img.rocket.new/generatedImages/rocket_gen_img_1e2a694e3-1772251093075.png",
  imageAlt: 'Phenom 300E cream leather interior with panoramic windows and ambient lighting',
  heightClass: 'h-80'
},
{
  name: 'Citation CJ4',
  category: 'Light Jet',
  range: '2,165 nm',
  passengers: 8,
  hourlyRate: '$4,800',
  available: true,
  imageUrl: "https://img.rocket.new/generatedImages/rocket_gen_img_1d3b458fe-1772251092670.png",
  imageAlt: 'Citation CJ4 cabin interior showing leather seats and polished wood trim details',
  heightClass: 'h-96'
},
{
  name: 'Pilatus PC-24',
  category: 'Super Light',
  range: '2,000 nm',
  passengers: 8,
  hourlyRate: '$5,100',
  available: false,
  availableIn: 'In 3 hrs',
  imageUrl: "https://img.rocket.new/generatedImages/rocket_gen_img_116d27d2c-1772251094784.png",
  imageAlt: 'Pilatus PC-24 wide cabin with club seating and natural light from large oval windows',
  heightClass: 'h-72'
},
{
  name: 'Cessna Citation XLS+',
  category: 'Mid Jet',
  range: '2,100 nm',
  passengers: 9,
  hourlyRate: '$5,600',
  available: true,
  imageUrl: "https://img.rocket.new/generatedImages/rocket_gen_img_1cd5eee62-1772251095361.png",
  imageAlt: 'Citation XLS+ forward cabin showing tan leather seats and walnut veneer cabinetry',
  heightClass: 'h-[22rem]'
},
{
  name: 'Hawker 800XP',
  category: 'Mid Jet',
  range: '2,540 nm',
  passengers: 8,
  hourlyRate: '$5,900',
  available: true,
  imageUrl: "https://img.rocket.new/generatedImages/rocket_gen_img_122514b73-1772251093096.png",
  imageAlt: 'Hawker 800XP interior with herringbone seating arrangement and mood lighting',
  heightClass: 'h-[19rem]'
},
{
  name: 'Learjet 75 Liberty',
  category: 'Light Jet',
  range: '2,080 nm',
  passengers: 6,
  hourlyRate: '$3,900',
  available: false,
  availableIn: 'Tomorrow',
  imageUrl: "https://img.rocket.new/generatedImages/rocket_gen_img_12cd90e3e-1772251093598.png",
  imageAlt: 'Learjet 75 compact executive cabin with white leather and carbon fibre accents',
  heightClass: 'h-80'
},
{
  name: 'Airbus H145',
  category: 'Helicopter',
  range: '680 nm',
  passengers: 6,
  hourlyRate: '$3,200',
  available: true,
  imageUrl: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=800&q=80",
  imageAlt: 'Airbus H145 luxury helicopter with spacious cabin interior and panoramic windows',
  heightClass: 'h-80'
},
{
  name: 'Sikorsky S-92',
  category: 'Helicopter',
  range: '594 nm',
  passengers: 19,
  hourlyRate: '$8,500',
  available: true,
  imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
  imageAlt: 'Sikorsky S-92 large executive helicopter on tarmac with twin turboshaft engines',
  heightClass: 'h-96'
},
{
  name: 'Airbus H225 Super Puma',
  category: 'Helicopter',
  range: '857 nm',
  passengers: 19,
  hourlyRate: '$9,200',
  available: true,
  imageUrl: "https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=800&q=80",
  imageAlt: 'Airbus H225 Super Puma heavy helicopter in flight over coastal landscape',
  heightClass: 'h-80'
},
{
  name: 'Leonardo AW189',
  category: 'Helicopter',
  range: '750 nm',
  passengers: 16,
  hourlyRate: '$7,800',
  available: false,
  availableIn: 'In 4 hrs',
  imageUrl: "https://images.unsplash.com/photo-1608023136037-626dad6c4b06?w=800&q=80",
  imageAlt: 'Leonardo AW189 twin-engine helicopter with executive interior configuration',
  heightClass: 'h-72'
},
{
  name: 'Airbus H175',
  category: 'Helicopter',
  range: '463 nm',
  passengers: 16,
  hourlyRate: '$7,100',
  available: true,
  imageUrl: "https://images.unsplash.com/photo-1581093196277-9f608bb3b511?w=800&q=80",
  imageAlt: 'Airbus H175 medium-heavy helicopter with modern avionics and luxury cabin',
  heightClass: 'h-[22rem]'
},
{
  name: 'Bell 525 Relentless',
  category: 'Helicopter',
  range: '460 nm',
  passengers: 16,
  hourlyRate: '$7,400',
  available: true,
  imageUrl: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80",
  imageAlt: 'Bell 525 Relentless super-medium helicopter showcasing its distinctive fuselage design',
  heightClass: 'h-[19rem]'
},
{
  name: 'Leonardo AW139',
  category: 'Helicopter',
  range: '573 nm',
  passengers: 15,
  hourlyRate: '$6,500',
  available: true,
  imageUrl: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=800&q=80",
  imageAlt: 'Leonardo AW139 medium helicopter with VIP interior and advanced flight systems',
  heightClass: 'h-80'
},
{
  name: 'Bell 412',
  category: 'Helicopter',
  range: '402 nm',
  passengers: 13,
  hourlyRate: '$5,800',
  available: false,
  availableIn: 'Tomorrow',
  imageUrl: "https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=800&q=80",
  imageAlt: 'Bell 412 twin-engine utility helicopter configured for executive passenger transport',
  heightClass: 'h-80'
}];


const FleetGallery: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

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
      { threshold: 0.1 }
    );

    const items = sectionRef.current?.querySelectorAll('.animate-on-scroll');
    items?.forEach((item) => {
      (item as HTMLElement).style.opacity = '0';
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="fleet" ref={sectionRef} className="py-24 px-6 md:px-10 bg-stratosphere">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div ref={titleRef} className="mb-16 animate-on-scroll">
          <div className="flex items-end justify-between flex-wrap gap-6">
            <div>
              <span className="text-amber text-[9px] tracking-[0.5em] uppercase font-medium mb-4 block">
                Available Fleet · 2026
              </span>
              <h2 className="font-display italic text-navy text-4xl md:text-6xl font-light leading-tight">
                Light &amp; Mid Cabin
              </h2>
            </div>
            <p className="text-navy/45 text-sm leading-relaxed max-w-xs font-light">
              Positioned within range. Each aircraft priced by the flight hour — no membership, no retainer.
            </p>
          </div>
          <div className="rose-divider mt-8" />
        </div>

        {/* Masonry grid */}
        <div className="masonry-grid">
          {lightJets.map((jet, i) =>
          <div key={jet.name} className={`animate-on-scroll stagger-${Math.min(i + 1, 5)}`}>
              <FleetCard {...jet} />
            </div>
          )}
        </div>
      </div>
    </section>);

};

export default FleetGallery;