'use client';

import React, { useEffect, useRef } from 'react';

const steps = [
  {
    label: 'Name the moment',
    description:
      'Tell us the city, the date, and how many seats you need. Same-day requests handled in under 60 seconds.',
    detail: 'Geneva by 18:00. Done.',
    accent: 'bg-amber',
  },
  {
    label: 'We match the aircraft',
    description:
      'Our brokers cross-reference 400+ positioned aircraft in real time. You receive three options — ranked by positioning cost, cabin configuration, and range margin.',
    detail: 'Three options. Two minutes.',
    accent: 'bg-rose-gold',
  },
  {
    label: 'Confirm and board',
    description:
      'One confirmation message. Crew briefed on your preferences. FBO notified. The door is sealed before you reach the top of the stairs.',
    detail: 'No terminals. No queues.',
    accent: 'bg-amber',
  },
];

const ProcessSection: React.FC = () => {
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
    <section id="process" ref={sectionRef} className="py-28 px-6 md:px-10 bg-navy relative overflow-hidden">
      {/* Background texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px',
        }}
      />

      {/* Decorative SVG lines — animated */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.04]" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <line x1="-200" y1="30%" x2="0" y2="30%" stroke="#E8913A" strokeWidth="1">
          <animate attributeName="x1" values="-200;110%" dur="12s" repeatCount="indefinite"/>
          <animate attributeName="x2" values="0;130%" dur="12s" repeatCount="indefinite"/>
        </line>
        <line x1="110%" y1="70%" x2="130%" y2="70%" stroke="#D4878F" strokeWidth="1">
          <animate attributeName="x1" values="110%;-200" dur="9s" repeatCount="indefinite"/>
          <animate attributeName="x2" values="130%;0" dur="9s" repeatCount="indefinite"/>
        </line>
      </svg>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-20 animate-on-scroll">
          <span className="text-amber text-[9px] tracking-[0.5em] uppercase font-medium mb-4 block">
            The Process
          </span>
          <div className="flex items-end justify-between flex-wrap gap-6">
            <h2 className="font-display italic text-stratosphere text-4xl md:text-6xl font-light leading-tight">
              From request to<br />
              <span className="text-amber/80">wheels up</span>
            </h2>
            <p className="text-stratosphere/40 text-sm leading-relaxed max-w-xs font-light">
              No membership required. No hidden fees. Transparent pricing from the first message.
            </p>
          </div>
          <div className="rose-divider mt-8 opacity-30" />
        </div>

        {/* Asymmetric 3-panel process */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-stratosphere/8">
          {steps.map((step, i) => (
            <div
              key={step.label}
              className={`animate-on-scroll stagger-${i + 1} process-card p-8 md:p-10 ${i < steps.length - 1 ? 'border-b md:border-b-0 md:border-r border-stratosphere/8' : ''} relative group`}
            >
              {/* Step number */}
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-6 h-6 ${step.accent} flex items-center justify-center`}>
                  <span className="text-navy text-[10px] font-bold">0{i + 1}</span>
                </div>
                <div className="flex-1 h-px bg-stratosphere/10" />
              </div>

              <h3 className="font-display italic text-stratosphere text-xl md:text-2xl font-light mb-4 leading-snug group-hover:text-amber transition-colors duration-300">
                {step.label}
              </h3>

              <p className="text-stratosphere/45 text-sm leading-relaxed mb-6 font-light">
                {step.description}
              </p>

              {/* Detail callout */}
              <div className="border-l-2 border-amber/40 pl-3">
                <span className="font-display italic text-amber/70 text-sm font-light">
                  {step.detail}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 flex flex-col sm:flex-row items-center gap-4 justify-center animate-on-scroll">
          <a href="#fleet" className="btn-amber px-10 py-3.5 text-xs font-semibold tracking-widest uppercase">
            Browse Available Aircraft
          </a>
          <a href="tel:+18005551234" className="btn-ghost px-10 py-3.5 text-xs font-semibold tracking-widest uppercase">
            Speak to a Broker Now
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;