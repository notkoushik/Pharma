import React from 'react';

interface GlintLogoProps {
  variant?: 'default' | 'light';
  compact?: boolean;
}

export const GlintLogo: React.FC<GlintLogoProps> = ({ variant = 'default', compact = false }) => {
  const titleColor = variant === 'light' ? 'text-white' : 'text-[#0E3A23]';
  const subtitleColor = variant === 'light' ? 'text-white/80' : 'text-[#4A5D52]';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={compact ? 32 : 36}
        height={compact ? 32 : 36}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M20 4C11.163 4 4 11.163 4 20C4 28.837 11.163 36 20 36C27.54 36 33.86 30.785 35.55 23.775C35.87 22.445 34.86 21.15 33.49 21.15H21.2C20.095 21.15 19.2 22.045 19.2 23.15V24.6C19.2 25.705 20.095 26.6 21.2 26.6H28.35C26.75 29.15 23.62 30.8 20 30.8C14.035 30.8 9.2 25.965 9.2 20C9.2 14.035 14.035 9.2 20 9.2C23.38 9.2 26.4 10.75 28.38 13.18C29.08 14.04 30.35 14.12 31.18 13.39L32.8 11.96C33.65 11.21 33.72 9.91 32.96 9.07C29.8 5.93 25.16 4 20 4Z"
          fill={variant === 'light' ? '#FFFFFF' : '#4E7D2A'}
        />
        <path
          d="M20 4C14.8 4 10.18 6.48 7.26 10.33L11.4 13.53C13.38 10.89 16.49 9.2 20 9.2C23.38 9.2 26.4 10.75 28.38 13.18C29.08 14.04 30.35 14.12 31.18 13.39L32.8 11.96C33.65 11.21 33.72 9.91 32.96 9.07C29.8 5.93 25.16 4 20 4Z"
          fill={variant === 'light' ? '#EAF3E4' : '#0E3A23'}
          fillOpacity="0.25"
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span className={`font-bold tracking-tight ${compact ? 'text-[17px]' : 'text-[20px]'} ${titleColor}`}>
          Glint
        </span>
        <span className={`text-[10.5px] font-medium tracking-[0.02em] mt-0.5 ${subtitleColor}`}>
          Pharmaceuticals
        </span>
      </div>
    </div>
  );
};
