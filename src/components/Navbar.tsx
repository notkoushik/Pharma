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
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E5ECE2] transition-colors duration-300">
      <div className="w-full px-4 sm:px-8 lg:px-14 xl:px-20">
        <div className="h-[64px] sm:h-[74px] flex items-center justify-between gap-4">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            aria-label="Glint Pharmaceuticals Home"
            className="hover:opacity-90 active:scale-[0.99] transition-all"
          >
            <GlintLogo compact />
          </Link>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-2 text-[14.5px] transition-colors duration-300 ${
                    isActive
                      ? 'font-semibold text-[#0E3A23]'
                      : 'font-medium text-[#3D5245] hover:text-[#0E3A23]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      className={`absolute left-0 right-0 -bottom-[2px] h-[2px] bg-[#4E7D2A] rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                      }`}
                      aria-hidden="true"
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-[#0E3A23] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-xs hover:bg-[#144D2F] hover:shadow-sm active:scale-[0.98] transition-all"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-[#E5ECE2] text-[#0E3A23] hover:bg-[#EAF3E4]/60 active:scale-95 transition-all"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            <span className="relative w-5 h-5 flex items-center justify-center">
              <Menu
                className={`w-5 h-5 absolute transition-all duration-300 ${
                  mobileOpen ? 'opacity-0 rotate-90 scale-75' : 'opacity-100 rotate-0 scale-100'
                }`}
              />
              <X
                className={`w-5 h-5 absolute transition-all duration-300 ${
                  mobileOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-75'
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Smooth Animated Mobile Backdrop & Drawer */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[64px] sm:top-[74px] bottom-0 bg-[#0E3A23]/30 backdrop-blur-xs z-40 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMobileOpen(false)}
        aria-hidden={!mobileOpen}
      />

      <div
        aria-hidden={!mobileOpen}
        className={`lg:hidden fixed inset-x-0 top-[64px] sm:top-[74px] z-50 border-t border-[#E5ECE2] bg-white px-4 pb-6 pt-3 shadow-xl max-h-[calc(100vh-64px)] overflow-y-auto transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobileOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-3 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
          {NAV_ITEMS.map((item, idx) => {
            const active =
              item.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                tabIndex={mobileOpen ? 0 : -1}
                style={{ transitionDelay: mobileOpen ? `${idx * 35}ms` : '0ms' }}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-[15.5px] transition-all duration-300 ${
                  active
                    ? 'bg-[#EAF3E4]/70 text-[#0E3A23] font-semibold'
                    : 'text-[#3D5245] hover:bg-[#F4F8F2] font-medium'
                }`}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={`w-1.5 h-5 rounded-full transition-colors ${
                      active ? 'bg-[#4E7D2A]' : 'bg-transparent'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </span>
                <ChevronRight
                  className={`w-4 h-4 transition-transform ${
                    active ? 'text-[#4E7D2A]' : 'text-[#9BB0A1]'
                  }`}
                />
              </Link>
            );
          })}

          <div className="pt-4 mt-2 border-t border-[#E5ECE2] space-y-2.5">
            <Link
              to="/contact"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMobileOpen(false)}
              className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0E3A23] px-5 py-3 text-[14.5px] font-semibold text-white hover:bg-[#144D2F] active:scale-[0.98] transition-all"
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
    </header>
  );
};
