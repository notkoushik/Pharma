import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronRight, Menu, X } from 'lucide-react';
import { GlintLogo } from './GlintLogo';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Therapeutic Areas', to: '/therapeutic-areas' },
  { label: 'Products', to: '/products' },
  { label: 'Contact', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E5ECE2]">
      <div className="w-full px-4 sm:px-8 lg:px-14 xl:px-20">
        <div className="h-[64px] sm:h-[74px] flex items-center justify-between gap-4">
          <Link to="/" onClick={() => setMobileOpen(false)} aria-label="Glint Pharmaceuticals Home">
            <GlintLogo compact />
          </Link>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-2 text-[14.5px] transition-colors ${
                    isActive
                      ? 'font-semibold text-[#0E3A23]'
                      : 'font-medium text-[#3D5245] hover:text-[#0E3A23]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="absolute left-0 right-0 -bottom-[2px] h-[2px] bg-[#4E7D2A] rounded-full"
                        aria-hidden="true"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#0E3A23] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-xs hover:bg-[#144D2F] transition-colors"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#F8FAF6] border border-[#E5ECE2] text-[#0E3A23] hover:bg-[#EAF3E4] active:scale-95 transition-all"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <>
          <div
            className="lg:hidden fixed inset-x-0 top-[64px] sm:top-[74px] bottom-0 bg-[#0E3A23]/30 backdrop-blur-xs z-40"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="lg:hidden fixed inset-x-0 top-[64px] sm:top-[74px] z-50 border-t border-[#E5ECE2] bg-white px-4 pb-6 pt-3 shadow-xl max-h-[calc(100vh-64px)] overflow-y-auto">
            <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item) => {
                const active =
                  item.to === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-[15.5px] transition-colors ${
                      active
                        ? 'bg-[#EAF3E4] text-[#0E3A23] font-semibold'
                        : 'text-[#3D5245] hover:bg-[#F8FAF6] font-medium'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`w-1.5 h-5 rounded-full ${
                          active ? 'bg-[#4E7D2A]' : 'bg-transparent'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </span>
                    <ChevronRight
                      className={`w-4 h-4 ${active ? 'text-[#4E7D2A]' : 'text-[#9BB0A1]'}`}
                    />
                  </Link>
                );
              })}

              <div className="pt-4 mt-2 border-t border-[#E5ECE2] space-y-2.5">
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0E3A23] px-5 py-3 text-[14.5px] font-semibold text-white hover:bg-[#144D2F] transition-colors"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <p className="text-center text-[11.5px] text-[#5A6B60]">
                  Pharmaceutical Marketing &amp; Distribution
                </p>
              </div>
            </nav>
          </div>
        </>
      )}
    </header>
  );
};
