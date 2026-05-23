'use client';

import React, { useState } from 'react';

interface BookingDrawerProps {
  aircraft: string;
  isOpen: boolean;
  onClose: () => void;
}

const BookingDrawer: React.FC<BookingDrawerProps> = ({ aircraft, isOpen, onClose }) => {
  const [cateringActive, setCateringActive] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submit handler — connect to backend here
    alert(`Reservation request submitted for ${aircraft}. A charter specialist will contact you within 5 minutes.`);
    onClose();
  };

  return (
    <div className={`booking-drawer ${isOpen ? 'open' : ''} p-6 flex flex-col`}>
      {/* Drawer header */}
      <div className="flex items-center justify-between mb-6 flex-shrink-0">
        <div>
          <span className="text-amber text-[9px] tracking-[0.4em] uppercase font-medium">Reserve</span>
          <h3 className="text-stratosphere font-display italic text-xl font-light mt-0.5">{aircraft}</h3>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center border border-stratosphere/15 text-stratosphere/50 hover:text-stratosphere hover:border-stratosphere/40 transition-colors"
          aria-label="Close booking drawer"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12"/>
          </svg>
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 flex-1">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-stratosphere/40 text-[9px] tracking-[0.3em] uppercase font-medium block mb-1.5">Departure</label>
            <input
              type="text"
              placeholder="KJFK / New York"
              className="charter-input w-full px-3 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="text-stratosphere/40 text-[9px] tracking-[0.3em] uppercase font-medium block mb-1.5">Destination</label>
            <input
              type="text"
              placeholder="LSGG / Geneva"
              className="charter-input w-full px-3 py-2.5 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-stratosphere/40 text-[9px] tracking-[0.3em] uppercase font-medium block mb-1.5">Date</label>
            <input
              type="date"
              className="charter-input w-full px-3 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="text-stratosphere/40 text-[9px] tracking-[0.3em] uppercase font-medium block mb-1.5">Passengers</label>
            <select className="charter-input w-full px-3 py-2.5 text-sm bg-transparent">
              {[1,2,3,4,5,6,7,8,9,10,11,12].map(n => (
                <option key={n} value={n} className="bg-navy">{n} {n === 1 ? 'passenger' : 'passengers'}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Catering toggle */}
        <div className="flex items-center justify-between py-3 border-t border-stratosphere/10 mt-1">
          <div>
            <p className="text-stratosphere/80 text-xs font-medium">Bespoke Catering</p>
            <p className="text-stratosphere/35 text-[10px] mt-0.5">Curated menu, dietary preferences noted</p>
          </div>
          <button
            type="button"
            onClick={() => setCateringActive(!cateringActive)}
            className={`toggle-track ${cateringActive ? 'active' : ''}`}
            aria-label="Toggle catering"
          >
            <div className="toggle-thumb" />
          </button>
        </div>

        <button
          type="submit"
          className="btn-amber w-full py-3.5 text-xs font-semibold tracking-widest uppercase mt-2"
        >
          Request This Aircraft
        </button>

        <p className="text-stratosphere/25 text-[9px] text-center tracking-wide mt-1">
          A charter specialist responds within 5 minutes
        </p>
      </form>
    </div>
  );
};

export default BookingDrawer;