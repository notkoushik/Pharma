import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  variant?: 'up' | 'scale' | 'left' | 'right' | 'none';
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  className = '',
  variant = 'up',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const hiddenState = (() => {
    switch (variant) {
      case 'scale':
        return 'opacity-0 scale-[0.96] translate-y-3';
      case 'left':
        return 'opacity-0 -translate-x-5';
      case 'right':
        return 'opacity-0 translate-x-5';
      case 'none':
        return 'opacity-0';
      case 'up':
      default:
        return 'opacity-0 translate-y-5';
    }
  })();

  const durationClass = variant === 'scale' ? 'duration-900' : 'duration-750';

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all ${durationClass} ease-[cubic-bezier(0.16,1,0.3,1)] ${
        visible ? 'opacity-100 translate-x-0 translate-y-0 scale-100' : hiddenState
      } ${className}`}
    >
      {children}
    </div>
  );
};
