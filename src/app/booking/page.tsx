'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { createClient } from '@/lib/supabase/client';

interface BookingFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  departure: string;
  destination: string;
  flightDate: string;
  passengers: number;
  catering: boolean;
  specialRequests: string;
  paymentMode: string;
}

const PAYMENT_MODES = [
  {
    id: 'bank_transfer',
    label: 'Bank Transfer',
    description: 'Direct wire to our escrow account',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2"/>
        <path d="M2 10h20"/>
      </svg>
    ),
  },
  {
    id: 'credit_card',
    label: 'Credit Card',
    description: 'Visa, Mastercard, Amex accepted',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2"/>
        <path d="M2 10h20"/>
        <path d="M6 15h2M10 15h4"/>
      </svg>
    ),
  },
  {
    id: 'wire_transfer',
    label: 'Wire Transfer',
    description: 'International SWIFT / IBAN',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/>
        <path d="M2 17l10 5 10-5"/>
        <path d="M2 12l10 5 10-5"/>
      </svg>
    ),
  },
  {
    id: 'crypto',
    label: 'Cryptocurrency',
    description: 'BTC, ETH, USDC accepted',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1 .46-4.96A2.5 2.5 0 0 1 9.5 2z"/>
        <path d="M14.5 7.5A2.5 2.5 0 0 1 17 10a2.5 2.5 0 0 1-2.5 2.5"/>
        <path d="M14.5 12.5A2.5 2.5 0 0 1 17 15a2.5 2.5 0 0 1-2.5 2.5"/>
        <path d="M9.5 7.5h5M9.5 12.5h5"/>
      </svg>
    ),
  },
];

function BookingFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const aircraftName = searchParams.get('aircraft') || '';
  const aircraftCategory = searchParams.get('category') || '';

  const [form, setForm] = useState<BookingFormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    departure: '',
    destination: '',
    flightDate: '',
    passengers: 1,
    catering: false,
    specialRequests: '',
    paymentMode: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.paymentMode) {
      setError('Please select a payment method to continue.');
      return;
    }
    setSubmitting(true);
    setError(null);

    try {
      const supabase = createClient();
      const { error: dbError } = await supabase.from('bookings').insert({
        aircraft_name: aircraftName,
        aircraft_category: aircraftCategory,
        first_name: form.firstName,
        last_name: form.lastName,
        email: form.email,
        phone: form.phone,
        departure: form.departure,
        destination: form.destination,
        flight_date: form.flightDate,
        passengers: form.passengers,
        catering: form.catering,
        special_requests: form.specialRequests || null,
        payment_mode: form.paymentMode,
        booking_status: 'pending',
      });

      if (dbError) {
        console.error('Booking error:', dbError.message);
        setError('Unable to submit your booking. Please try again.');
        return;
      }

      setSubmitted(true);
    } catch (err: any) {
      console.error('Unexpected error:', err);
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-stratosphere flex items-center justify-center px-6">
        <div className="max-w-lg w-full text-center">
          <div className="w-16 h-16 rounded-full bg-amber/15 border border-amber/30 flex items-center justify-center mx-auto mb-8">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#E8913A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6L9 17l-5-5"/>
            </svg>
          </div>
          <span className="text-amber text-[9px] tracking-[0.5em] uppercase font-medium block mb-4">Reservation Received</span>
          <h2 className="font-display italic text-navy text-4xl font-light mb-4">
            Your booking is confirmed
          </h2>
          <p className="text-navy/55 text-sm leading-relaxed mb-2">
            A charter specialist will contact you within 5 minutes to finalise your <span className="text-navy font-medium">{aircraftName}</span> reservation.
          </p>
          <p className="text-navy/40 text-xs mb-10">Confirmation sent to {form.email}</p>
          <div className="rose-divider mb-10 opacity-40" />
          <Link
            href="/home"
            className="btn-amber inline-block px-10 py-3.5 text-[10px] font-semibold tracking-widest uppercase"
          >
            Back to Fleet
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stratosphere">
      <Header />

      <main className="pt-28 pb-24 px-6 md:px-10">
        <div className="max-w-3xl mx-auto">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-10">
            <Link href="/home" className="text-navy/40 text-[10px] tracking-[0.3em] uppercase font-medium hover:text-amber transition-colors">
              Fleet
            </Link>
            <span className="text-navy/25 text-[10px]">/</span>
            <span className="text-amber text-[10px] tracking-[0.3em] uppercase font-medium">Reserve</span>
          </div>

          {/* Page header */}
          <div className="mb-12">
            <span className="text-amber text-[9px] tracking-[0.5em] uppercase font-medium block mb-3">
              Charter Reservation
            </span>
            <h1 className="font-display italic text-navy text-4xl md:text-5xl font-light leading-tight mb-2">
              {aircraftName || 'Reserve Your Aircraft'}
            </h1>
            {aircraftCategory && (
              <p className="text-navy/45 text-sm font-light">{aircraftCategory}</p>
            )}
            <div className="rose-divider mt-8" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-10">

            {/* Section 1: Personal Details */}
            <div>
              <h2 className="text-navy text-[9px] tracking-[0.4em] uppercase font-semibold mb-6 flex items-center gap-3">
                <span className="w-5 h-px bg-amber inline-block" />
                Passenger Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-navy/50 text-[9px] tracking-[0.3em] uppercase font-medium block mb-2">First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    required
                    placeholder="Marcus"
                    className="charter-input-light w-full px-4 py-3 text-sm"
                  />
                </div>
                <div>
                  <label className="text-navy/50 text-[9px] tracking-[0.3em] uppercase font-medium block mb-2">Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    required
                    placeholder="Threlkeld"
                    className="charter-input-light w-full px-4 py-3 text-sm"
                  />
                </div>
                <div>
                  <label className="text-navy/50 text-[9px] tracking-[0.3em] uppercase font-medium block mb-2">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="marcus@meridian.com"
                    className="charter-input-light w-full px-4 py-3 text-sm"
                  />
                </div>
                <div>
                  <label className="text-navy/50 text-[9px] tracking-[0.3em] uppercase font-medium block mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    placeholder="+1 212 555 0100"
                    className="charter-input-light w-full px-4 py-3 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Flight Details */}
            <div>
              <h2 className="text-navy text-[9px] tracking-[0.4em] uppercase font-semibold mb-6 flex items-center gap-3">
                <span className="w-5 h-px bg-amber inline-block" />
                Flight Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-navy/50 text-[9px] tracking-[0.3em] uppercase font-medium block mb-2">Departure *</label>
                  <input
                    type="text"
                    name="departure"
                    value={form.departure}
                    onChange={handleChange}
                    required
                    placeholder="KJFK / New York"
                    className="charter-input-light w-full px-4 py-3 text-sm"
                  />
                </div>
                <div>
                  <label className="text-navy/50 text-[9px] tracking-[0.3em] uppercase font-medium block mb-2">Destination *</label>
                  <input
                    type="text"
                    name="destination"
                    value={form.destination}
                    onChange={handleChange}
                    required
                    placeholder="EGLL / London"
                    className="charter-input-light w-full px-4 py-3 text-sm"
                  />
                </div>
                <div>
                  <label className="text-navy/50 text-[9px] tracking-[0.3em] uppercase font-medium block mb-2">Flight Date *</label>
                  <input
                    type="date"
                    name="flightDate"
                    value={form.flightDate}
                    onChange={handleChange}
                    required
                    className="charter-input-light w-full px-4 py-3 text-sm"
                  />
                </div>
                <div>
                  <label className="text-navy/50 text-[9px] tracking-[0.3em] uppercase font-medium block mb-2">Passengers *</label>
                  <select
                    name="passengers"
                    value={form.passengers}
                    onChange={handleChange}
                    className="charter-input-light w-full px-4 py-3 text-sm bg-white"
                  >
                    {[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19].map(n => (
                      <option key={n} value={n}>{n} {n === 1 ? 'passenger' : 'passengers'}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Catering toggle */}
              <div className="flex items-center justify-between mt-4 p-4 border border-navy/10 bg-navy/[0.02]">
                <div>
                  <p className="text-navy text-sm font-medium">Bespoke Catering</p>
                  <p className="text-navy/45 text-xs mt-0.5">Curated menu, dietary preferences noted</p>
                </div>
                <button
                  type="button"
                  onClick={() => setForm(prev => ({ ...prev, catering: !prev.catering }))}
                  className={`toggle-track-light ${form.catering ? 'active' : ''}`}
                  aria-label="Toggle catering"
                >
                  <div className="toggle-thumb-light" />
                </button>
              </div>

              {/* Special requests */}
              <div className="mt-4">
                <label className="text-navy/50 text-[9px] tracking-[0.3em] uppercase font-medium block mb-2">Special Requests</label>
                <textarea
                  name="specialRequests"
                  value={form.specialRequests}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Dietary requirements, ground transport, specific preferences..."
                  className="charter-input-light w-full px-4 py-3 text-sm resize-none"
                />
              </div>
            </div>

            {/* Section 3: Payment Mode */}
            <div>
              <h2 className="text-navy text-[9px] tracking-[0.4em] uppercase font-semibold mb-6 flex items-center gap-3">
                <span className="w-5 h-px bg-amber inline-block" />
                Payment Method
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PAYMENT_MODES.map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setForm(prev => ({ ...prev, paymentMode: mode.id }))}
                    className={`payment-option text-left p-4 border transition-all duration-300 ${
                      form.paymentMode === mode.id
                        ? 'border-amber bg-amber/8 shadow-amber-glow/20'
                        : 'border-navy/12 bg-white hover:border-navy/25'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`mt-0.5 transition-colors duration-300 ${form.paymentMode === mode.id ? 'text-amber' : 'text-navy/40'}`}>
                        {mode.icon}
                      </div>
                      <div>
                        <p className={`text-sm font-medium transition-colors duration-300 ${form.paymentMode === mode.id ? 'text-navy' : 'text-navy/70'}`}>
                          {mode.label}
                        </p>
                        <p className="text-navy/40 text-xs mt-0.5">{mode.description}</p>
                      </div>
                      <div className="ml-auto mt-0.5">
                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                          form.paymentMode === mode.id ? 'border-amber' : 'border-navy/20'
                        }`}>
                          {form.paymentMode === mode.id && (
                            <div className="w-2 h-2 rounded-full bg-amber" />
                          )}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-center gap-3 p-4 border border-rose-gold/40 bg-rose-gold/8">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D4878F" strokeWidth="2" strokeLinecap="round">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 8v4M12 16h.01"/>
                </svg>
                <p className="text-rose-gold text-sm">{error}</p>
              </div>
            )}

            {/* Submit */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="btn-amber w-full py-4 text-[10px] font-semibold tracking-widest uppercase disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                    </svg>
                    Submitting Reservation...
                  </span>
                ) : (
                  'Confirm Reservation'
                )}
              </button>
              <p className="text-navy/30 text-[9px] text-center tracking-wide mt-3">
                A charter specialist responds within 5 minutes · No charge until confirmed
              </p>
            </div>

          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-stratosphere flex items-center justify-center">
        <div className="text-navy/40 text-sm">Loading...</div>
      </div>
    }>
      <BookingFormContent />
    </Suspense>
  );
}
