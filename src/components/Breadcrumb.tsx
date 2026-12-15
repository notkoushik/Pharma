import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbProps {
  current: string;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ current }) => {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] text-[#5A6B60] mb-4">
      <Link to="/" className="hover:text-[#0E3A23] font-medium transition-colors">
        Home
      </Link>
      <ChevronRight className="w-3.5 h-3.5 text-[#8AA090]" />
      <span className="text-[#0E3A23] font-semibold">{current}</span>
    </nav>
  );
};
