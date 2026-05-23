import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-navy/10 bg-stratosphere py-10 px-6 md:px-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Logo + links */}
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
          <AppLogo text="CAPINT" size={28} className="text-navy" />
          <div className="flex items-center gap-8">
            {['Fleet', 'Process', 'Privacy', 'Terms'].map((link, i, arr) => (
              <React.Fragment key={link}>
                <a
                  href="#"
                  className="text-navy/50 hover:text-navy text-sm font-medium transition-colors duration-200"
                >
                  {link}
                </a>
                {i < arr.length - 1 && (
                  <span className="text-navy/20 text-sm hidden md:inline">·</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Right: Social + copyright */}
        <div className="flex items-center gap-6">
          {/* Instagram */}
          <a href="#" className="text-navy/40 hover:text-amber transition-colors duration-200" aria-label="Instagram">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
            </svg>
          </a>
          {/* LinkedIn */}
          <a href="#" className="text-navy/40 hover:text-amber transition-colors duration-200" aria-label="LinkedIn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
              <rect x="2" y="9" width="4" height="12"/>
              <circle cx="4" cy="4" r="2"/>
            </svg>
          </a>
          <span className="text-navy/35 text-sm">© 2026 Capint Aviation</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;