import React from 'react';
import type { TherapeuticAreaId } from '../data/pharmaData';

interface IconProps {
  className?: string;
}

export const OrthopedicIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path
      d="M12.2 8.2C10.5 7.3 8.4 8.2 7.8 10C7.3 11.4 7.9 12.9 9 13.7C8.2 14.9 8.5 16.5 9.7 17.3C10.9 18.1 12.5 17.8 13.4 16.7L19.3 22.6C18.2 23.5 17.9 25.1 18.7 26.3C19.5 27.5 21.1 27.8 22.3 27C23.1 28.1 24.6 28.7 26 28.2C27.8 27.6 28.7 25.5 27.8 23.8C27.2 22.6 26 22 24.8 22.1L17.9 15.2C18 14 17.4 12.8 16.2 12.2C15.5 11.8 14.7 11.8 14 12C14.1 10.4 13.5 8.9 12.2 8.2Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const GeneralSurgeryIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path
      d="M27.5 8.5C28.8 9.8 28.8 11.9 27.5 13.2L15.2 25.5L9 27L10.5 20.8L22.8 8.5C24.1 7.2 26.2 7.2 27.5 8.5Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M19.5 11.8L24.2 16.5M8 29H28"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

export const UrologyIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path
      d="M11 7.5C11 12.5 14 14.5 14.8 17.5M25 7.5C25 12.5 22 14.5 21.2 17.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M11 19.2C11 16.2 14.1 14.5 18 14.5C21.9 14.5 25 16.2 25 19.2C25 23.2 21.4 25.8 19.6 27.2V30H16.4V27.2C14.6 25.8 11 23.2 11 19.2Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </svg>
);

export const NephrologyIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path
      d="M14.2 10.2C10.5 9.2 7.2 12.2 7.2 17C7.2 22 10.6 25.5 14 24.4C15.5 23.9 16 21.8 15 20.1C14.1 18.6 14.1 16.2 15.1 14.7C16.2 13 15.8 10.7 14.2 10.2Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M21.8 10.2C25.5 9.2 28.8 12.2 28.8 17C28.8 22 25.4 25.5 22 24.4C20.5 23.9 20 21.8 21 20.1C21.9 18.6 21.9 16.2 20.9 14.7C19.8 13 20.2 10.7 21.8 10.2Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M15.2 18.2C16.5 19.5 17 22 17 28.5M20.8 18.2C19.5 19.5 19 22 19 28.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

export const GeneralMedicineIcon: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path
      d="M11 8V14.5C11 18.4 14.1 21.5 18 21.5C21.9 21.5 25 18.4 25 14.5V8"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M9.5 8H12.5M23.5 8H26.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M18 21.5V25C18 27.8 20.2 30 23 30C25.8 30 28 27.8 28 25V20.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <circle cx="28" cy="18.2" r="2.3" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

export const TherapeuticAreaIcon: React.FC<{ id: TherapeuticAreaId; className?: string }> = ({
  id,
  className = 'w-8 h-8',
}) => {
  switch (id) {
    case 'orthopedic':
      return <OrthopedicIcon className={className} />;
    case 'general-surgery':
      return <GeneralSurgeryIcon className={className} />;
    case 'urology':
      return <UrologyIcon className={className} />;
    case 'nephrology':
      return <NephrologyIcon className={className} />;
    case 'general-medicine':
      return <GeneralMedicineIcon className={className} />;
  }
};
