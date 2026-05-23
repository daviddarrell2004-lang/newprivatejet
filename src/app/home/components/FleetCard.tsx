'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import AppImage from '@/components/ui/AppImage';

interface FleetCardProps {
  name: string;
  category: string;
  range: string;
  passengers: number;
  hourlyRate: string;
  available: boolean;
  availableIn?: string;
  imageUrl: string;
  imageAlt: string;
  heightClass: string;
}

const FleetCard: React.FC<FleetCardProps> = ({
  name,
  category,
  range,
  passengers,
  hourlyRate,
  available,
  availableIn,
  imageUrl,
  imageAlt,
  heightClass,
}) => {
  const router = useRouter();

  const handleReserve = () => {
    const params = new URLSearchParams({ aircraft: name, category });
    router.push(`/booking?${params.toString()}`);
  };

  return (
    <div className={`masonry-item fleet-card ${heightClass} group`}>
      {/* Image */}
      <div className="fleet-card-inner absolute inset-0">
        <AppImage
          src={imageUrl}
          alt={imageAlt}
          fill
          className="object-cover"
        />
      </div>

      {/* Overlay */}
      <div className="fleet-card-overlay" />

      {/* Availability badge */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
        {available ? (
          <span className="flex items-center gap-1.5 bg-amber/15 border border-amber/40 backdrop-blur-sm px-2.5 py-1 text-amber text-[9px] tracking-[0.3em] uppercase font-medium badge-pulse">
            <span className="w-1 h-1 rounded-full bg-amber" />
            Available Now
          </span>
        ) : (
          <span className="flex items-center gap-1.5 bg-stratosphere/10 border border-stratosphere/20 backdrop-blur-sm px-2.5 py-1 text-stratosphere/60 text-[9px] tracking-[0.3em] uppercase font-medium">
            <span className="w-1 h-1 rounded-full bg-stratosphere/40" />
            {availableIn}
          </span>
        )}
      </div>

      {/* Category top-right */}
      <div className="absolute top-4 right-4 z-10">
        <span className="text-stratosphere/50 text-[9px] tracking-[0.3em] uppercase font-medium">
          {category}
        </span>
      </div>

      {/* Card content — bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-10 p-5">
        {/* Aircraft name */}
        <h3 className="font-display italic text-stratosphere text-2xl font-light mb-1 group-hover:text-amber transition-colors duration-400">
          {name}
        </h3>

        {/* Specs row */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-1.5 text-stratosphere/50 text-[10px] tracking-wide">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/>
              <path d="M2 12h20"/>
            </svg>
            {range}
          </div>
          <div className="w-px h-3 bg-stratosphere/15" />
          <div className="flex items-center gap-1.5 text-stratosphere/50 text-[10px] tracking-wide">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
            {passengers} pax
          </div>
          <div className="w-px h-3 bg-stratosphere/15" />
          <div className="text-amber text-[10px] tracking-wide font-medium">
            From {hourlyRate}/hr
          </div>
        </div>

        {/* Rose-gold divider */}
        <div className="rose-divider mb-4 opacity-30" />

        {/* CTA */}
        <button
          onClick={handleReserve}
          className="btn-amber w-full py-2.5 text-[10px] font-semibold tracking-widest uppercase"
        >
          Reserve This Aircraft
        </button>
      </div>
    </div>
  );
};

export default FleetCard;