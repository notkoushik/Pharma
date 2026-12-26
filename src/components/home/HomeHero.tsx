import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import { PRODUCTS, type ProductItem } from '../../data/pharmaData';
import { RibbonRise, RibbonRun, ribbonColours } from '../CartonRibbon';

interface HomeHeroProps {
  /** False while the logo intro is still covering the page. */
  ready: boolean;
}

/**
 * The hero is laid out like a Glint carton: words top left, the ribbon running along the
 * bottom and rising to the right, and the product standing on it in its own pack colours.
 */
export const HomeHero: React.FC<HomeHeroProps> = ({ ready }) => {
  const [activeId, setActiveId] = useState(PRODUCTS[0].id);
  const product = PRODUCTS.find((p) => p.id === activeId) ?? PRODUCTS[0];

  // Load the other packs once the page is showing, so switching is instant.
  useEffect(() => {
    if (!ready) return;
    PRODUCTS.forEach(({ image }) => {
      new Image().src = image;
    });
  }, [ready]);

  return (
    <section
      className="ribbon-scope relative overflow-hidden bg-white lg:h-[clamp(620px,calc(100svh-74px),820px)]"
      style={ribbonColours(product.ribbon)}
    >
      <div className="grid h-full lg:grid-cols-[minmax(0,52fr)_minmax(0,48fr)]">
        {/* Headline */}
        <div
          className={`flex flex-col justify-center px-4 pt-10 sm:px-8 sm:pt-14 lg:pt-6 lg:pb-[calc(var(--rb-r)+24px)] lg:pl-14 lg:pr-10 xl:pl-20 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            ready ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <h1 className="max-w-[11em] text-display font-bold text-primary text-balance">
            Building Trusted Connections in the HealthCare Industry
          </h1>
          <p className="mt-5 max-w-[34rem] text-lead text-ink-soft">
            A Pharmaceutical Marketing Company dedicated to delivering Quality Medicines to
            HealthCare Professionals and Patients across the Industry.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4 sm:gap-x-7">
            <Link
              to="/products"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-body font-semibold text-white hover:bg-[#144D2F] active:scale-[0.98]"
            >
              Explore Products
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/about"
              className="inline-flex min-h-12 items-center text-body font-semibold text-primary underline decoration-secondary decoration-2 underline-offset-[6px] hover:text-secondary"
            >
              Discover Glint
            </Link>
          </div>
        </div>

        {/* Product standing on the ribbon */}
        <div className="flex min-h-0 flex-col pt-8 lg:pt-6">
          <div className="flex min-h-0 flex-1 items-end justify-center px-4 sm:px-8 lg:pl-0 lg:pr-14 xl:pr-20">
            <img
              key={product.id}
              src={product.image}
              alt={`${product.name} ${product.genericName}, carton and contents`}
              width={1200}
              height={900}
              fetchPriority="high"
              className={`h-auto max-h-full w-full max-w-[680px] object-contain object-bottom ${
                ready ? 'animate-fade-up' : 'opacity-0'
              }`}
            />
          </div>

          <div className="relative ml-4 sm:ml-8 lg:ml-0">
            <RibbonRise drawn={ready} />
            <div className="pb-10 pl-[calc(var(--rb-w)+20px)] pr-4 pt-[calc(var(--rb-w)+16px)] sm:pr-8 lg:pb-7 lg:pl-[calc(var(--rb-w)+28px)] lg:pr-14 xl:pr-20">
              <div
                role="group"
                aria-label="Choose a product to view"
                className="grid grid-cols-2 gap-x-5 sm:grid-cols-3"
              >
                {PRODUCTS.map((item) => {
                  const active = item.id === product.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setActiveId(item.id)}
                      className={`min-h-11 border-b-2 text-left text-caption font-semibold lg:min-h-10 ${
                        active
                          ? 'border-(--ribbon-a) text-primary'
                          : 'border-line text-ink-soft hover:border-[#9BB0A1] hover:text-primary'
                      }`}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>

              <p className="sr-only" aria-live="polite">
                Showing {product.name}
              </p>
              {/* All six share one grid cell, so the ribbon stays put when the product changes */}
              <div className="mt-5 grid lg:mt-4">
                {PRODUCTS.map((item) => (
                  <ProductSummary key={item.id} product={item} active={item.id === product.id} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <RibbonRun
        drawn={ready}
        className="hidden w-[calc(52%+var(--rb-w))] lg:block"
      />
    </section>
  );
};

const ProductSummary: React.FC<{ product: ProductItem; active: boolean }> = ({
  product,
  active,
}) => (
  <div
    className={`[grid-area:1/1] transition-opacity duration-300 ${
      active ? 'opacity-100' : 'invisible opacity-0'
    }`}
  >
    <p className="text-body font-semibold text-primary">{product.genericName}</p>
    <p className="mt-1 text-small text-ink-soft">
      {product.strength ? `${product.strength}, ${product.packSize}` : product.packSize}
    </p>
    <p className="mt-1 text-small text-ink-soft">{product.prescriptionStatus}</p>
    {product.safetyAlert && (
      <p className="mt-1 flex items-start gap-1.5 text-small font-semibold text-red-800">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        Caution: {product.safetyAlert}
      </p>
    )}
    <Link
      to={`/products/${product.id}`}
      className="group mt-2 inline-flex min-h-8 items-center gap-1.5 text-small font-semibold text-primary underline decoration-line decoration-2 underline-offset-4 hover:decoration-secondary"
    >
      {product.name} details
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  </div>
);
