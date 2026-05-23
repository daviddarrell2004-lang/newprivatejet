'use client';

import React, { useEffect, useRef } from 'react';

interface TestimonialBandProps {
  quote: string;
  author: string;
  role: string;
  detail?: string;
}

const TestimonialBand: React.FC<TestimonialBandProps> = ({
  quote,
  author,
  role,
  detail,
}) => {
  const bandRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.transition = 'opacity 1.4s cubic-bezier(0.16, 1, 0.3, 1), transform 1.4s cubic-bezier(0.16, 1, 0.3, 1)';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    const inner = bandRef.current?.querySelector('.testimonial-inner') as HTMLElement | null;
    if (inner) {
      inner.style.opacity = '0';
      inner.style.transform = 'translateY(30px)';
      observer.observe(inner);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={bandRef} className="testimonial-band py-20 md:py-28 px-6 md:px-10 relative overflow-hidden">
      {/* Decorative large quote mark */}
      <div className="absolute top-8 left-8 opacity-[0.06] pointer-events-none select-none">
        <span className="font-display text-[18rem] leading-none text-stratosphere italic font-light">"</span>
      </div>

      <div className="max-w-4xl mx-auto relative z-10 testimonial-inner text-center">
        {/* Opening quote mark */}
        <div className="mb-8">
          <span className="text-amber/50 font-display text-5xl italic font-light leading-none">"</span>
        </div>

        <blockquote className="font-display italic text-stratosphere text-2xl md:text-4xl font-light leading-relaxed mb-10">
          {quote}
        </blockquote>

        <div className="rose-divider w-24 mx-auto mb-8 opacity-50" />

        <div className="flex flex-col items-center gap-1">
          <span className="text-stratosphere/90 text-sm font-medium tracking-wide">{author}</span>
          <span className="text-stratosphere/45 text-xs tracking-[0.2em] uppercase">{role}</span>
          {detail && (
            <span className="text-amber/70 text-[10px] tracking-[0.3em] uppercase mt-1">{detail}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default TestimonialBand;