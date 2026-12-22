import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { GlintLogo } from './GlintLogo';
import { WhatsAppIcon, getWhatsAppUrl } from './WhatsAppButton';

const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Therapeutic Areas', to: '/therapeutic-areas' },
  { label: 'Products', to: '/products' },
  { label: 'Quality & Safety', to: '/quality-compliance' },
  { label: 'Contact', to: '/contact' },
];

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(
    'D.No 6-1/10, Sai Ram Nagar Colony, Kistareddypet, Ameenpur, Patancheruvu, Sangareddy, Hyderabad 502032'
  );

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-[#E5ECE2]">
      <div className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 py-7 sm:py-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 sm:gap-6 pb-6 border-b border-[#EDF2EA]">
          <Link to="/" aria-label="Glint Pharmaceuticals Home">
            <GlintLogo compact />
          </Link>

          <nav
            className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-7 gap-y-2.5"
            aria-label="Footer Navigation"
          >
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-[13.5px] font-medium text-[#3D5245] hover:text-[#0E3A23] transition-colors py-0.5"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="tel:+918688353005"
              aria-label="Call Glint Pharmaceuticals"
              className="w-9 h-9 rounded-full bg-[#EAF3E4] text-[#0E3A23] inline-flex items-center justify-center hover:bg-[#0E3A23] hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a
              href={getWhatsAppUrl('Hello Glint Pharmaceuticals, I would like to connect.')}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="w-9 h-9 rounded-full bg-[#EAF3E4] text-[#0E3A23] inline-flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
            </a>
            <a
              href="mailto:glintpharmaceuticals@gmail.com"
              aria-label="Email Glint Pharmaceuticals"
              className="w-9 h-9 rounded-full bg-[#EAF3E4] text-[#0E3A23] inline-flex items-center justify-center hover:bg-[#0E3A23] hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Official Registered Address & Direct Contact Row */}
        <div className="py-4 border-b border-[#EDF2EA] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 text-[12.5px] sm:text-[13px] text-[#4A5D52]">
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start sm:items-center gap-2 hover:text-[#0E3A23] transition-colors"
          >
            <MapPin className="w-4 h-4 text-[#4E7D2A] shrink-0 mt-0.5 sm:mt-0" />
            <span>
              <strong className="font-semibold text-[#0E3A23]">GLINT PHARMACEUTICALS</strong>
              <span className="mx-1.5 text-[#9BB0A1]">&middot;</span>
              D.No : 6-1/10, Sai Ram Nagar Colony, Kistareddypet, Ameenpur, Patancheruvu,
              Sangareddy, Hyderabad &ndash; 502032.
            </span>
          </a>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 shrink-0">
            <a
              href="tel:+918688353005"
              className="inline-flex items-center gap-1.5 font-semibold text-[#0E3A23] hover:text-[#4E7D2A] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#4E7D2A]" />
              <span>8688353005</span>
            </a>
            <a
              href="mailto:glintpharmaceuticals@gmail.com"
              className="inline-flex items-center gap-1.5 font-medium text-[#3D5245] hover:text-[#0E3A23] transition-colors break-all"
            >
              <Mail className="w-3.5 h-3.5 text-[#4E7D2A] shrink-0" />
              <span>glintpharmaceuticals@gmail.com</span>
            </a>
          </div>
        </div>

        <div className="pt-5 pb-14 sm:pb-2 sm:pr-16 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 text-[12px] sm:text-[12.5px] text-[#5A6B60]">
          <p>&copy; 2026 Glint Pharmaceuticals. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <Link to="/quality-compliance" className="hover:text-[#0E3A23] transition-colors">
              Quality &amp; Pharmacovigilance
            </Link>
            <span aria-hidden="true">|</span>
            <Link to="/privacy-policy" className="hover:text-[#0E3A23] transition-colors">
              Privacy Policy
            </Link>
            <span aria-hidden="true">|</span>
            <Link to="/terms" className="hover:text-[#0E3A23] transition-colors">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
