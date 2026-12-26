import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

const OUTER_G_PATH =
  'M 26.129 29.268 L 38.305 29.268 L 38.305 29.322 L 38.305 31.918 L 38.305 34.514 C 38.305 45.048, 29.687 53.667, 19.153 53.667 L 19.153 53.667 C 8.618 53.667, 0.000 45.048, 0.000 34.514 L 0.000 19.152 C 0.000 8.618, 8.618 0.000, 19.153 0.000 L 19.153 0.000 C 29.687 0.000, 38.305 8.618, 38.305 19.152 L 38.305 19.694 L 35.813 19.694 L 35.813 19.152 C 35.813 9.989, 28.316 2.492, 19.153 2.492 L 19.152 2.492 C 9.989 2.492, 2.492 9.989, 2.492 19.152 L 2.492 34.515 C 2.492 43.678, 9.989 51.175, 19.152 51.175 L 19.153 51.175 C 28.316 51.175, 35.813 43.678, 35.813 34.515 L 35.813 31.918 L 26.129 31.918 Z';

const INNER_P_PATH =
  'M 18.959 15.094 C 22.589 15.094, 25.532 18.037, 25.532 21.666 C 25.532 25.296, 22.589 28.238, 18.959 28.238 C 17.315 28.238, 15.812 27.635, 14.659 26.637 L 14.659 35.892 L 12.415 35.892 L 12.415 22.261 C 12.397 22.065, 12.387 21.867, 12.387 21.666 C 12.387 18.037, 15.330 15.094, 18.959 15.094 Z M 18.959 17.366 C 21.334 17.366, 23.260 19.292, 23.260 21.666 C 23.260 24.041, 21.334 25.966, 18.959 25.966 C 16.585 25.966, 14.659 24.041, 14.659 21.666 C 14.659 19.292, 16.585 17.366, 18.959 17.366 Z';

const INTRO_SEEN_KEY = 'glint-intro-seen';

const readIntroSeen = () => {
  try {
    return window.sessionStorage.getItem(INTRO_SEEN_KEY) === '1';
  } catch {
    return false;
  }
};

// Plays once per visit, so reloading or returning to the home page goes straight to the content.
let hasPlayedHeroIntro = typeof window !== 'undefined' && readIntroSeen();

const markIntroPlayed = () => {
  hasPlayedHeroIntro = true;
  try {
    window.sessionStorage.setItem(INTRO_SEEN_KEY, '1');
  } catch {
    // Storage can be blocked; the intro then plays once per page load.
  }
};

export const getHasPlayedHeroIntro = () => hasPlayedHeroIntro;

interface HeroIntroProps {
  onComplete: () => void;
}

export const HeroIntro: React.FC<HeroIntroProps> = ({ onComplete }) => {
  const [exiting, setExiting] = useState(false);
  const [unmounted, setUnmounted] = useState(() => hasPlayedHeroIntro);

  useEffect(() => {
    if (hasPlayedHeroIntro) {
      onComplete();
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      markIntroPlayed();
      setUnmounted(true);
      onComplete();
      return;
    }

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
      onComplete();
    }, 1900);

    const unmountTimer = window.setTimeout(() => {
      markIntroPlayed();
      setUnmounted(true);
    }, 2500);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(unmountTimer);
    };
  }, [onComplete]);

  if (unmounted || typeof document === 'undefined') return null;

  const handleDismiss = () => {
    if (exiting) return;
    setExiting(true);
    onComplete();
    window.setTimeout(() => {
      markIntroPlayed();
      setUnmounted(true);
    }, 450);
  };

  return createPortal(
    <div
      onClick={handleDismiss}
      role="presentation"
      className={`fixed inset-0 z-[100] overflow-hidden flex items-center justify-center bg-white px-6 transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div
        className={`relative z-10 flex flex-col items-center transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          exiting ? 'scale-[1.015]' : 'scale-100'
        }`}
      >
        <div className="flex items-center gap-4 sm:gap-5">
          {/* GP Emblem formed from fine drawing threads */}
          <div className="gp-mark-settle">
            <svg
              className="w-[62px] h-[86px] sm:w-[76px] sm:h-[106px]"
              viewBox="-1 -1 40.4 55.7"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {/* Delicate counter-thread shimmer */}
              <path
                d={OUTER_G_PATH}
                pathLength={100}
                stroke="#0E3A23"
                strokeWidth="0.45"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                className="gp-thread-accent"
              />
              {/* Outer G capsule thread -> solid fill */}
              <path
                d={OUTER_G_PATH}
                pathLength={100}
                stroke="#749E3E"
                strokeWidth="0.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="#749E3E"
                fillRule="evenodd"
                className="gp-thread-main gp-fill-outer"
              />
              {/* Inner P thread -> solid fill */}
              <path
                d={INNER_P_PATH}
                pathLength={100}
                stroke="#749E3E"
                strokeWidth="0.65"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="#749E3E"
                fillRule="evenodd"
                className="gp-thread-inner gp-fill-inner"
              />
            </svg>
          </div>

          {/* Brand Name cleanly fading in as threads form the GP emblem */}
          <div className="flex flex-col leading-none">
            <span className="gp-wordmark-title text-[42px] sm:text-[54px] font-semibold tracking-tight text-[#749E3E]">
              Glint
            </span>
            <span className="gp-wordmark-subtitle text-[14px] sm:text-[17px] font-medium tracking-[0.04em] text-[#678F35] mt-1">
              Pharmaceuticals
            </span>
            <div className="gp-rule-expand mt-2.5 h-[2px] w-full rounded-full bg-gradient-to-r from-[#749E3E] via-[#4E7D2A] to-transparent" />
          </div>
        </div>

        <p className="gp-tagline-reveal mt-6 text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.16em] text-[#4A5D52]/80 text-center">
          Pharmaceutical Marketing
        </p>
      </div>
    </div>,
    document.body
  );
};
