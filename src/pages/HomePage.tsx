import React, { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import { PRODUCTS, THERAPEUTIC_AREAS, getProductsForArea } from '../data/pharmaData';
import { RibbonRise, RibbonRun, ribbonColours } from '../components/CartonRibbon';
import { HeroIntro, getHasPlayedHeroIntro } from '../components/HeroIntro';
import { HomeHero } from '../components/home/HomeHero';
import { Reveal } from '../components/Reveal';
import { WhatsAppIcon, getWhatsAppUrl } from '../components/WhatsAppButton';

const GUTTER = 'px-4 sm:px-8 lg:px-14 xl:px-20';

const QUALITY_COMMITMENTS = [
  {
    title: 'Manufacturer Transparency',
    description:
      'Manufacturer names, licence numbers, and certifications are taken directly from the pack label.',
  },
  {
    title: 'Temperature-Safe Handling',
    description:
      'Temperature-monitored storage below 25°C aligned with Quality standards to preserve product potency.',
  },
  {
    title: 'Batch Traceability & CoA',
    description:
      'Full batch-level documentation, expiry controls, and Certificate of Analysis verification supporting Hospital compliance.',
  },
];

/** The product whose details illustrate the quality section. */
const LABEL_PRODUCT = PRODUCTS.find((p) => p.manufacturer) ?? PRODUCTS[0];

export const HomePage: React.FC = () => {
  const [heroReady, setHeroReady] = useState(() => getHasPlayedHeroIntro());
  const handleIntroComplete = useCallback(() => setHeroReady(true), []);

  return (
    <div className="w-full">
      <HeroIntro onComplete={handleIntroComplete} />
      <HomeHero ready={heroReady} />

      {/* Welcome statement */}
      <section className={`bg-surface ${GUTTER} py-12 sm:py-16`}>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,52fr)_minmax(0,48fr)] lg:items-end lg:gap-0">
          <p className="max-w-[24em] text-title font-semibold text-primary text-balance lg:pr-10">
            Welcome to one of the Fastest Growing Marketing Companies in the Pharmaceutical
            Industry.
          </p>
          <div className="max-w-[34rem] lg:pl-[calc(108px*0.36+28px)]">
            <p className="text-body text-ink-soft">
              Glint Pharmaceuticals is a Pharmaceutical Marketing Company dedicated to delivering
              Quality Medicines across five focused therapeutic specialties.
            </p>
            <Link
              to="/about"
              className="mt-3 inline-flex min-h-11 items-center text-body font-semibold text-primary underline decoration-secondary decoration-2 underline-offset-[6px] hover:text-secondary"
            >
              More About Us
            </Link>
          </div>
        </div>
      </section>

      {/* Product range: a ruled catalogue plate, no cards */}
      <section className={`bg-white ${GUTTER} pt-16 pb-6 sm:pt-24 sm:pb-12`}>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 pb-8 sm:pb-10">
          <h2 className="text-title font-bold text-primary">Our Products</h2>
          <Link
            to="/products"
            className="group inline-flex min-h-11 items-center gap-2 text-body font-semibold text-primary hover:text-secondary"
          >
            Search and filter the range
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <Reveal>
          <ul className="grid gap-px border-t border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((product) => (
              <li key={product.id} className="bg-white" style={ribbonColours(product.ribbon)}>
                {/* Compact rows on phones, catalogue cells from the small breakpoint up */}
                <Link
                  to={`/products/${product.id}`}
                  className="group grid h-full grid-cols-[38%_minmax(0,1fr)] items-center gap-x-5 py-6 sm:flex sm:flex-col sm:items-stretch sm:px-6 sm:pb-10 sm:pt-8 lg:px-8 lg:pb-12 lg:pt-10"
                >
                  <div>
                    <img
                      src={product.image}
                      alt=""
                      width={1200}
                      height={900}
                      loading="lazy"
                      className="h-auto w-full"
                    />
                    {/* The pack stands on a strip of its own ribbon */}
                    <span
                      className="block h-1 w-full origin-left bg-linear-to-r from-(--ribbon-a) to-(--ribbon-b) transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100 sm:h-1.5 sm:scale-x-[0.18]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="sm:mt-6">
                    <h3 className="text-lead font-bold text-primary sm:text-heading">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-small text-ink-soft sm:mt-1.5 sm:text-body">
                      {product.genericName}
                    </p>
                    <p className="mt-2 text-small text-ink-soft sm:mt-4">
                      {product.strength
                        ? `${product.strength}, ${product.packSize}`
                        : product.packSize}
                    </p>
                    <p className="mt-0.5 text-small text-ink-soft">{product.prescriptionStatus}</p>
                    {product.safetyAlert && (
                      <p className="mt-1.5 flex items-start gap-1.5 text-small font-semibold text-red-800">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        Caution: {product.safetyAlert}
                      </p>
                    )}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Therapeutic divisions: an index in large type */}
      <section className={`bg-primary text-white ${GUTTER} py-16 sm:py-24`}>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="max-w-[9em] text-title font-bold">Therapeutic Divisions</h2>
            <p className="mt-4 max-w-[26rem] text-body text-white/80">
              Specialized Pharmaceutical Marketing across five focused HealthCare divisions.
            </p>
          </div>

          <ul className="border-t border-white/20">
            {THERAPEUTIC_AREAS.map((area) => (
              <li key={area.id} className="border-b border-white/20">
                <Link
                  to={`/therapeutic-areas?area=${area.id}`}
                  className="group grid gap-x-8 gap-y-2 py-7 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_auto] md:items-center"
                >
                  <h3 className="text-title font-semibold transition-colors group-hover:text-[#B9DC9F]">
                    {area.name}
                  </h3>
                  <div>
                    <p className="text-body text-white/80">{area.shortDesc}</p>
                    <p className="mt-1.5 text-small font-semibold text-[#B9DC9F]">
                      {getProductsForArea(area.id).length} products
                    </p>
                  </div>
                  <ArrowRight
                    className="hidden h-6 w-6 text-[#B9DC9F] transition-transform duration-300 group-hover:translate-x-1.5 md:block"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Quality: the commitments beside a real product label */}
      <section className={`bg-white ${GUTTER} py-16 sm:py-24`}>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="max-w-[12em] text-title font-bold text-primary">
              Committed to Quality, Driven by Care.
            </h2>
            <p className="mt-4 max-w-[34rem] text-lead text-ink-soft">
              The composition, strength, and manufacturer details we publish come from the packs
              themselves, so you can compare them with the box in your hand.
            </p>
            <dl className="mt-10 max-w-[36rem] space-y-7">
              {QUALITY_COMMITMENTS.map(({ title, description }) => (
                <div key={title}>
                  <dt className="text-body font-bold text-primary">{title}</dt>
                  <dd className="mt-1 text-body text-ink-soft">{description}</dd>
                </div>
              ))}
            </dl>
            <Link
              to="/quality-compliance"
              className="mt-9 inline-flex min-h-11 items-center text-body font-semibold text-primary underline decoration-secondary decoration-2 underline-offset-[6px] hover:text-secondary"
            >
              Quality and adverse reaction reporting
            </Link>
          </div>

          <Reveal className="lg:self-center">
            <ProductLabel />
          </Reveal>
        </div>
      </section>

      {/* Contact: closes on the ribbon in Glint's own greens */}
      <section className="ribbon-scope relative overflow-hidden border-t border-line bg-white">
        <div className="grid lg:grid-cols-[minmax(0,52fr)_minmax(0,48fr)]">
          <div className="px-4 pb-12 pt-16 sm:px-8 sm:pt-24 lg:pb-[calc(var(--rb-r)+72px)] lg:pl-14 lg:pr-10 xl:pl-20">
            <h2 className="max-w-[12em] text-title font-bold text-primary">Speak to our team</h2>
            <p className="mt-4 max-w-[32rem] text-lead text-ink-soft">
              Ask about a product, request prescribing information, or start a trade inquiry.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl(
                  'Hello Glint Pharmaceuticals, I would like to inquire about your products.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-7 text-body font-semibold text-primary hover:bg-[#1EBE5D] active:scale-[0.98]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Message on WhatsApp
              </a>
              <Link
                to="/contact"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-7 text-body font-semibold text-white hover:bg-[#144D2F] active:scale-[0.98]"
              >
                Send an Inquiry
              </Link>
            </div>
          </div>

          <div className="relative ml-4 sm:ml-8 lg:ml-0 lg:mt-24">
            <RibbonRise />
            <div className="pb-14 pl-[calc(var(--rb-w)+20px)] pr-4 pt-[calc(var(--rb-w)+28px)] sm:pr-8 lg:pl-[calc(var(--rb-w)+28px)] lg:pr-14 lg:pt-[calc(var(--rb-w)+44px)] xl:pr-20">
              <a
                href="tel:+918688353005"
                className="text-title font-bold tabular-nums text-primary hover:text-secondary"
              >
                +91 8688353005
              </a>
              <p className="mt-2 text-body text-ink-soft">
                Monday to Saturday, 9:00 AM to 6:30 PM IST
              </p>
              <a
                href="mailto:glintpharmaceuticals@gmail.com"
                className="mt-4 inline-flex min-h-11 items-center break-all text-body font-semibold text-primary underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-secondary"
              >
                glintpharmaceuticals@gmail.com
              </a>
            </div>
          </div>
        </div>
        <RibbonRun className="hidden w-[calc(52%+var(--rb-w))] lg:block" />
      </section>
    </div>
  );
};

/** A real product's pack details, set out like the back of its carton. */
const ProductLabel: React.FC = () => {
  const { name, genericName, composition, compositionBasis, storageCondition, manufacturer, cautions, ribbon, id } =
    LABEL_PRODUCT;

  return (
    <figure
      className="ribbon-scope relative overflow-hidden rounded-md border border-line bg-white shadow-[0_24px_60px_-32px_rgba(14,58,35,0.35)]"
      style={{ ...ribbonColours(ribbon), '--rb-r': '64px' } as React.CSSProperties}
    >
      <div className="px-6 pt-7 sm:px-9 sm:pt-9">
        <p className="text-body text-primary">{genericName}</p>
        <p className="text-heading font-bold text-(--ribbon-a)">{name}</p>

        <dl className="mt-6 grid gap-x-8 gap-y-5 text-small text-ink-soft sm:grid-cols-2">
          <div>
            <dt className="font-bold text-primary">Composition</dt>
            <dd className="mt-1">
              {compositionBasis}:
              {composition.map((item) => (
                <span key={item.ingredient} className="block">
                  {item.ingredient} {item.amount}, {item.note}
                </span>
              ))}
            </dd>
          </div>
          {manufacturer && (
            <div>
              <dt className="font-bold text-primary">Manufactured by</dt>
              <dd className="mt-1">
                {manufacturer.name} ({manufacturer.certification})
                <span className="block">{manufacturer.address}</span>
                <span className="block">Mfg. Lic. No. {manufacturer.licence}</span>
              </dd>
            </div>
          )}
          <div>
            <dt className="font-bold text-primary">Storage</dt>
            <dd className="mt-1">{storageCondition}</dd>
          </div>
          <div>
            <dt className="font-bold text-primary">Caution</dt>
            <dd className="mt-1">{cautions[0]}</dd>
          </div>
        </dl>
      </div>

      <div className="relative mt-4 h-32">
        <RibbonRun className="w-[calc(58%+var(--rb-w))]" />
        <div className="absolute inset-y-0 left-[58%] right-0">
          <RibbonRise />
          <figcaption className="absolute bottom-4 left-[calc(var(--rb-w)+16px)] right-4">
            <Link
              to={`/products/${id}`}
              className="inline-flex min-h-11 items-center text-small font-semibold text-primary underline decoration-line decoration-2 underline-offset-4 hover:decoration-secondary"
            >
              See the full details
            </Link>
          </figcaption>
        </div>
      </div>
    </figure>
  );
};
