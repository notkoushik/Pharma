import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { WhatsAppFloat } from './WhatsAppButton';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0E3A23] w-full">
      <Navbar />
      <main className="flex-1 w-full">
        <div key={pathname} className="animate-page-enter w-full">
          {children}
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};
