import React from 'react';

interface GlintLogoProps {
  variant?: 'default' | 'light';
  compact?: boolean;
}

export const GlintLogo: React.FC<GlintLogoProps> = ({ variant = 'default', compact = false }) => {
  const brandColor = variant === 'light' ? '#FFFFFF' : '#749E3E';
  const titleColor = variant === 'light' ? 'text-white' : 'text-[#749E3E]';
  const subtitleColor = variant === 'light' ? 'text-white/85' : 'text-[#678F35]';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={compact ? 30 : 34}
        height={compact ? 42 : 48}
        viewBox="0 0 38.4 53.7"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M 26.129 29.268 L 38.305 29.268 L 38.305 29.322 L 38.305 31.918 L 38.305 34.514 C 38.305 45.048, 29.687 53.667, 19.153 53.667 L 19.153 53.667 C 8.618 53.667, 0.000 45.048, 0.000 34.514 L 0.000 19.152 C 0.000 8.618, 8.618 0.000, 19.153 0.000 L 19.153 0.000 C 29.687 0.000, 38.305 8.618, 38.305 19.152 L 38.305 19.694 L 35.813 19.694 L 35.813 19.152 C 35.813 9.989, 28.316 2.492, 19.153 2.492 L 19.152 2.492 C 9.989 2.492, 2.492 9.989, 2.492 19.152 L 2.492 34.515 C 2.492 43.678, 9.989 51.175, 19.152 51.175 L 19.153 51.175 C 28.316 51.175, 35.813 43.678, 35.813 34.515 L 35.813 31.918 L 26.129 31.918 Z"
          fill={brandColor}
          fillRule="evenodd"
        />
        <path
          d="M 18.959 15.094 C 22.589 15.094, 25.532 18.037, 25.532 21.666 C 25.532 25.296, 22.589 28.238, 18.959 28.238 C 17.315 28.238, 15.812 27.635, 14.659 26.637 L 14.659 35.892 L 12.415 35.892 L 12.415 22.261 C 12.397 22.065, 12.387 21.867, 12.387 21.666 C 12.387 18.037, 15.330 15.094, 18.959 15.094 Z M 18.959 17.366 C 21.334 17.366, 23.260 19.292, 23.260 21.666 C 23.260 24.041, 21.334 25.966, 18.959 25.966 C 16.585 25.966, 14.659 24.041, 14.659 21.666 C 14.659 19.292, 16.585 17.366, 18.959 17.366 Z"
          fill={brandColor}
          fillRule="evenodd"
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`font-semibold tracking-tight ${
            compact ? 'text-[23px] sm:text-[26px]' : 'text-[26px]'
          } ${titleColor}`}
        >
          Glint
        </span>
        <span
          className={`${
            compact ? 'text-[10px] sm:text-[10.5px]' : 'text-[10.5px]'
          } font-medium tracking-[0.01em] mt-0.5 ${subtitleColor}`}
        >
          Pharmaceuticals
        </span>
      </div>
    </div>
  );
};
