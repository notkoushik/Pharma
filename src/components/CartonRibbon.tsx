import React, { useId } from 'react';

interface RibbonProps {
  /** The ribbon draws itself in when this turns true. */
  drawn?: boolean;
  className?: string;
}

/*
 * The two-tone ribbon printed on every Glint carton. Place inside a `ribbon-scope`
 * element; set `--ribbon-a` (vivid) and `--ribbon-b` (dark) there to recolour it.
 */

/** Upper half: enters from the right edge, turns, and drops down the left side of its parent. */
export const RibbonRise: React.FC<RibbonProps> = ({ drawn = true, className = '' }) => (
  <div className={`ribbon ribbon-rise ${drawn ? 'is-drawn' : ''} ${className}`} aria-hidden="true">
    <span className="ribbon-band" />
    <span className="ribbon-stem" />
    <svg className="ribbon-corner" viewBox="0 0 100 100">
      <path
        d="M0 100A100 100 0 0 1 100 0V36A64 64 0 0 0 36 100Z"
        style={{ fill: 'var(--ribbon-a)' }}
      />
    </svg>
  </div>
);

/** Lower half: runs in from the left along the bottom of its parent, then turns down. */
export const RibbonRun: React.FC<RibbonProps> = ({ drawn = true, className = '' }) => {
  const gradientId = useId();
  return (
    <div className={`ribbon ribbon-run ${drawn ? 'is-drawn' : ''} ${className}`} aria-hidden="true">
      <span className="ribbon-band" />
      <svg className="ribbon-corner" viewBox="0 0 100 100">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0.2" style={{ stopColor: 'var(--ribbon-b)' }} />
            <stop offset="0.9" style={{ stopColor: 'var(--ribbon-a)' }} />
          </linearGradient>
        </defs>
        <path d="M0 0A100 100 0 0 1 100 100H64A64 64 0 0 0 0 36Z" fill={`url(#${gradientId})`} />
      </svg>
    </div>
  );
};

/** Inline style that sets a product's carton colours on a `ribbon-scope` element. */
export const ribbonColours = ([vivid, dark]: readonly [string, string]) =>
  ({ '--ribbon-a': vivid, '--ribbon-b': dark }) as React.CSSProperties;
