import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  ShieldCheck,
  Stethoscope,
  ThermometerSnowflake,
} from 'lucide-react';
import { PRODUCTS, THERAPEUTIC_AREAS } from '../data/pharmaData';
import { HeroIntro, getHasPlayedHeroIntro } from '../components/HeroIntro';
import { Reveal } from '../components/Reveal';

const HOME_SHOWCASE_SLIDES = [
  {
    src: '/images/hq-building.jpg',
    alt: 'Glint Pharmaceuticals corporate headquarters with GP emblem on glass facade',
    eyebrow: 'Corporate Headquarters',
    title: 'Glint Pharmaceuticals, Hyderabad',
  },
  {
    src: '/images/about-pharma-lab.jpg',
    alt: 'Pharmaceutical scientists examining sterile flasks in a modern laboratory',
    eyebrow: 'Quality Assurance',
    title: 'WHO-GMP Verified Formulations',
  },
  {
    src: '/images/about-coldchain-hub.jpg',
    alt: 'Temperature-controlled pharmaceutical storage facility',
    eyebrow: 'Quality Storage',
    title: 'Temperature-Controlled Handling',
  },
  {
    src: '/images/about-quality-capsules.jpg',
    alt: 'Green and white pharmaceutical capsules alongside sterile glass vials',
    eyebrow: 'Therapeutic Portfolio',
    title: 'Precision Across Five Divisions',
  },
  {
    src: '/images/about-medical-team.jpg',
    alt: 'Doctors and clinical pharmacists consulting in a sunlit hospital corridor',
    eyebrow: 'Medical Collaboration',
    title: 'Trusted by Healthcare Professionals',
  },
];

const PHARMA_STANDARDS = [
  {
    title: 'WHO-GMP Quality Partners',
    description:
      'Every formulation is sourced exclusively from certified, audited Quality Partners adhering to strict WHO-GMP protocols.',
    Icon: ShieldCheck,
  },
  {
    title: 'Temperature-Safe Handling',
    description:
      'Temperature-monitored storage below 25°C aligned with Quality standards to preserve product potency.',
    Icon: ThermometerSnowflake,
  },
  {
    title: 'Batch Traceability & CoA',
    description:
      'Full batch-level documentation, expiry controls, and Certificate of Analysis verification supporting Hospital compliance.',
    Icon: ClipboardCheck,
  },
  {
    title: 'Specialist Medical Focus',
    description:
      'Dedicated scientific engagement across Orthopedic, General Surgery, Urology, Nephrology, and General Medicine.',
    Icon: Stethoscope,
  },
];

const HOME_SLIDE_INTERVAL_MS = 3000;

const MARKETING_PILLARS = [
  {
    number: '01',
    title: 'Scientific Brand Positioning',
    description:
      'Evidence-led Pharmaceutical Marketing aligned with real clinical needs and specialist prescribing protocols.',
  },
  {
    number: '02',
    title: 'Specialist Engagement',
    description:
      'Focused detailing across Orthopedic, General Surgery, Urology, Nephrology, and General Medicine divisions.',
  },
  {
    number: '03',
    title: 'Quality-Assured Portfolio',
    description:
      'WHO-GMP Certified formulations backed by clear clinical composition, pack standards, and safety documentation.',
  },
  {
    number: '04',
    title: 'Responsive Field Support',
    description:
      'Direct coordination with Hospitals, Clinics, and Pharmacies across the HealthCare Industry.',
  },
];

export const HomePage: React.FC = () => {
  const [heroReady, setHeroReady] = useState(() => getHasPlayedHeroIntro());
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 3);

  const handleIntroComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  const nextSlide = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % HOME_SHOWCASE_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveSlide(
      (prev) => (prev - 1 + HOME_SHOWCASE_SLIDES.length) % HOME_SHOWCASE_SLIDES.length
    );
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(nextSlide, HOME_SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, nextSlide]);

  const currentSlide = HOME_SHOWCASE_SLIDES[activeSlide];

  const heroMotion = `transition-all duration-750 ease-[cubic-bezier(0.16,1,0.3,1)] ${
    heroReady ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
  }`;

  return (
    <div className="w-full">
      <HeroIntro onComplete={handleIntroComplete} />

      {/* Full-Width Hero Section */}
      <section className="relative w-full overflow-hidden bg-white border-b border-[#E5ECE2]">
        {/* Subtle flowing connection curve across the hero */}
        <svg
          className={`pointer-events-none hidden lg:block absolute left-0 bottom-4 w-[62%] h-[220px] z-0 transition-opacity duration-1000 ${
            heroReady ? 'opacity-100' : 'opacity-0'
          }`}
          viewBox="0 0 800 220"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M -20 190 C 160 190, 220 55, 420 78 C 580 96, 650 175, 820 120"
            stroke="#749E3E"
            strokeOpacity="0.16"
            strokeWidth="1.5"
            className="animate-flow-dash"
          />
          <path
            d="M -20 208 C 190 165, 290 95, 470 112 C 620 126, 680 185, 820 155"
            stroke="#0E3A23"
            strokeOpacity="0.08"
            strokeWidth="1"
            className="animate-flow-dash"
          />
        </svg>

        <svg
          className={`pointer-events-none hidden lg:block absolute right-0 top-0 w-[340px] h-[340px] text-[#4E7D2A] z-20 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            heroReady ? 'opacity-85 translate-x-0 translate-y-0' : 'opacity-0 translate-x-6 -translate-y-6'
          }`}
          viewBox="0 0 340 340"
          fill="none"
          aria-hidden="true"
        >
          <g className="animate-botanical-float">
            <path
              d="M170 0H340V220C280 185 235 125 205 60C192 32 180 12 170 0Z"
              fill="#4E7D2A"
              fillOpacity="0.88"
            />
            <path
              d="M250 0H340V140C305 112 275 64 250 0Z"
              fill="#0E3A23"
              fillOpacity="0.25"
            />
          </g>
        </svg>

        <div className="w-full px-4 sm:px-8 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-6 items-center py-8 sm:py-14 lg:py-0 lg:min-h-[560px]">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 lg:pr-8 z-10">
              <div
                style={{ transitionDelay: '40ms' }}
                className={`inline-flex items-center gap-2.5 mb-3 sm:mb-4 ${heroMotion}`}
              >
                <span className="text-[10.5px] sm:text-[12px] font-semibold uppercase tracking-[0.09em] sm:tracking-[0.12em] text-[#4E7D2A]">
                  Pharmaceutical Marketing
                </span>
                <span className="w-6 sm:w-8 h-[1.5px] bg-[#4E7D2A]/60 shrink-0" aria-hidden="true" />
              </div>

              <h1
                style={{ transitionDelay: '130ms' }}
                className={`text-[30px] sm:text-[46px] lg:text-[52px] xl:text-[58px] font-bold text-[#0E3A23] leading-[1.13] tracking-[-0.02em] ${heroMotion}`}
              >
                Building Trusted Connections in the{' '}
                <span className="italic font-semibold text-[#4E7D2A]">HealthCare Industry</span>
              </h1>

              <p
                style={{ transitionDelay: '220ms' }}
                className={`mt-4 sm:mt-5 text-[14.5px] sm:text-[17px] text-[#4A5D52] leading-relaxed max-w-[540px] ${heroMotion}`}
              >
                A Pharmaceutical Marketing Company dedicated to delivering Quality Medicines to
                HealthCare Professionals and Patients across the Industry.
              </p>

              <div
                style={{ transitionDelay: '310ms' }}
                className={`mt-6 sm:mt-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-3.5 ${heroMotion}`}
              >
                <Link
                  to="/about"
                  className="btn-sheen group w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0E3A23] px-7 py-3 text-[14.5px] font-semibold text-white hover:bg-[#144D2F] hover:shadow-md active:scale-[0.98] transition-all shadow-xs"
                >
                  <span>Discover Glint</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/products"
                  className="glass-surface w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center rounded-full px-7 py-3 text-[14.5px] font-semibold text-[#0E3A23] hover:border-[#4E7D2A]/50 hover:shadow-md active:scale-[0.98] transition-all"
                >
                  Explore Products
                </Link>
              </div>
            </div>

            {/* Right Visual Column */}
            <div className="lg:col-span-6 relative lg:self-stretch flex items-end lg:-mr-14 xl:-mr-20">
              <div
                style={{ transitionDelay: '180ms' }}
                className={`relative w-full h-[225px] sm:h-[380px] lg:h-[560px] rounded-2xl lg:rounded-none lg:rounded-tl-[96px] overflow-hidden shadow-sm lg:shadow-none border border-[#E5ECE2] lg:border-0 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  heroReady ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-[0.97] translate-y-4'
                }`}
              >
                <img
                  src="/images/hero-collaboration.jpg"
                  alt="Three doctors in white coats collaborating in a clinical consultation room"
                  className="w-full h-full object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.025]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/45 via-transparent to-transparent hidden lg:block"
                  aria-hidden="true"
                />
                {/* Frosted glass trust chip over hero photography */}
                <div className="glass-pill hidden sm:inline-flex items-center gap-2.5 rounded-full px-4 py-2 absolute bottom-5 left-5 lg:bottom-7 lg:left-7 z-20">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="animate-beacon-ring absolute inline-flex h-full w-full rounded-full bg-[#4E7D2A]" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4E7D2A]" />
                  </span>
                  <span className="text-[12px] font-semibold text-[#0E3A23] tracking-tight">
                    WHO-GMP Partner Network
                  </span>
                </div>
                <svg
                  className="pointer-events-none lg:hidden absolute right-0 bottom-0 w-24 h-24 text-[#4E7D2A]"
                  viewBox="0 0 100 100"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M100 18C65 28 38 62 24 100H100V18Z"
                    fill="#4E7D2A"
                    fillOpacity="0.65"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Welcome Statement Band */}
      <section className="w-full bg-white border-b border-[#E5ECE2]">
        <div className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 py-5 sm:py-6">
          <Reveal delay={60}>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-center gap-2.5 sm:gap-4 text-center sm:text-left">
              <span className="inline-flex items-center justify-center gap-2 self-center sm:self-auto shrink-0 rounded-full bg-[#EAF3E4] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#0E3A23]">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-beacon-ring absolute inline-flex h-full w-full rounded-full bg-[#4E7D2A]" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4E7D2A]" />
                </span>
                Welcome
              </span>
              <p className="text-[15px] sm:text-[17px] lg:text-[18.5px] font-medium text-[#0E3A23] leading-snug tracking-[-0.01em]">
                Welcome to one of the{' '}
                <span className="font-semibold text-[#4E7D2A]">
                  Fastest Growing Marketing Companies
                </span>{' '}
                in the Pharmaceutical Industry.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Who We Are Split Section with Rotating Pharma Showcase */}
      <section className="w-full overflow-hidden px-4 sm:px-8 lg:px-14 xl:px-20 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-14 items-center">
          <Reveal variant="scale" className="lg:col-span-6">
            <div
              className="relative h-[230px] sm:h-[330px] lg:h-[370px] overflow-hidden rounded-2xl border border-[#E5ECE2] bg-white shadow-xs group"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              role="region"
              aria-roledescription="carousel"
              aria-label="Glint Pharmaceuticals rotating facility and medical showcase"
            >
              {HOME_SHOWCASE_SLIDES.map((slide, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <div
                    key={slide.src}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? 'opacity-100 translate-x-0 z-10'
                        : 'opacity-0 translate-x-4 pointer-events-none z-0'
                    }`}
                  >
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      className={`w-full h-full object-cover ${
                        isActive ? 'animate-ken-burns' : ''
                      }`}
                    />
                  </div>
                );
              })}

              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0E3A23]/45 via-[#0E3A23]/10 to-transparent z-20"
                aria-hidden="true"
              />

              <div className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4 z-30 flex items-end justify-between gap-3">
                <div
                  key={currentSlide.src}
                  className="glass-pill animate-fade-up rounded-xl px-3 py-1.5 sm:px-3.5 sm:py-2 max-w-[78%]"
                >
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#4E7D2A]">
                    {currentSlide.eyebrow}
                  </p>
                  <p className="text-[12.5px] sm:text-[13.5px] font-semibold text-[#0E3A23] leading-snug">
                    {currentSlide.title}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous image"
                    className="glass-pill w-8 h-8 rounded-full inline-flex items-center justify-center text-[#0E3A23] hover:bg-white active:scale-95 transition-all"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next image"
                    className="glass-pill w-8 h-8 rounded-full inline-flex items-center justify-center text-[#0E3A23] hover:bg-white active:scale-95 transition-all"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-white/30 z-30"
                aria-hidden="true"
              >
                {!isPaused && (
                  <div
                    key={activeSlide}
                    className="animate-slide-progress h-full w-full bg-[#749E3E]"
                  />
                )}
              </div>
            </div>

            <div className="mt-3 flex items-center justify-center gap-2">
              {HOME_SHOWCASE_SLIDES.map((slide, idx) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`View image ${idx + 1}: ${slide.title}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeSlide
                      ? 'w-6 bg-[#0E3A23]'
                      : 'w-2 bg-[#C8D9C0] hover:bg-[#749E3E]'
                  }`}
                />
              ))}
            </div>
          </Reveal>

          <Reveal variant="right" delay={120} className="lg:col-span-6">
            <div className="border-l-2 border-[#4E7D2A] pl-4 sm:pl-8">
              <p className="text-[11px] sm:text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#4E7D2A] mb-1.5 sm:mb-2">
                Who We Are
              </p>
              <h2 className="text-[24px] sm:text-[34px] font-bold text-[#0E3A23] tracking-tight leading-snug">
                A Trusted Partner in Pharmaceutical Growth
              </h2>
              <p className="mt-3 sm:mt-4 text-[14.5px] sm:text-[16px] text-[#4A5D52] leading-relaxed max-w-2xl">
                Glint Pharmaceuticals is a Pharmaceutical Marketing Company dedicated to delivering
                Quality Medicines across five focused therapeutic specialties.
              </p>
              <Link
                to="/about"
                className="group mt-5 sm:mt-6 inline-flex items-center gap-2 text-[14px] sm:text-[14.5px] font-semibold text-[#0E3A23] underline decoration-[#4E7D2A] decoration-2 underline-offset-4 hover:text-[#4E7D2A] transition-colors py-1"
              >
                <span>More About Us</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Dedicated Pharmaceutical Marketing Module */}
      <section className="w-full bg-white border-y border-[#E5ECE2]">
        <div className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 py-10 sm:py-16">
          <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-8 sm:mb-10">
            <div className="max-w-2xl">
              <p className="text-[11px] sm:text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#4E7D2A] mb-1.5">
                Pharmaceutical Marketing Excellence
              </p>
              <h2 className="text-[24px] sm:text-[32px] font-bold text-[#0E3A23] leading-tight tracking-tight">
                How We Build Trusted Brands in the HealthCare Industry
              </h2>
              <div className="mt-2.5 w-10 h-[2.5px] bg-[#4E7D2A] rounded-full" />
            </div>
            <p className="text-[13.5px] sm:text-[14.5px] text-[#5A6B60] leading-relaxed max-w-md">
              Focused, ethical Pharmaceutical Marketing built around Quality formulations, clear
              clinical communication, and dependable specialty coverage.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {MARKETING_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.number} delay={idx * 90}>
                <div className="glass-surface group h-full rounded-2xl p-5 sm:p-6 hover:border-[#4E7D2A]/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col">
                  <span className="text-[28px] sm:text-[32px] font-bold text-[#B8CBB0] group-hover:text-[#4E7D2A] transition-colors duration-300 tracking-tight leading-none">
                    {pillar.number}
                  </span>
                  <h3 className="mt-3.5 text-[16.5px] sm:text-[17.5px] font-bold text-[#0E3A23] leading-snug">
                    {pillar.title}
                  </h3>
                  <div className="mt-2.5 h-[2px] w-7 rounded-full bg-[#4E7D2A]/40 group-hover:w-14 group-hover:bg-[#4E7D2A] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />
                  <p className="mt-3 text-[13.5px] sm:text-[14px] text-[#4A5D52] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Interactive Specialty Coverage Strip inside Marketing Module */}
          <Reveal delay={160} className="mt-6 sm:mt-8">
            <div className="rounded-2xl border border-[#E5ECE2] bg-white px-5 py-4 sm:px-6 sm:py-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#4E7D2A] mr-1">
                  Active Marketing Divisions:
                </span>
                {THERAPEUTIC_AREAS.map((area) => (
                  <Link
                    key={area.id}
                    to={`/therapeutic-areas?area=${area.id}`}
                    className="rounded-full bg-[#EAF3E4] px-3.5 py-1 text-[12px] font-semibold text-[#0E3A23] hover:bg-[#0E3A23] hover:text-white transition-colors"
                  >
                    {area.name}
                  </Link>
                ))}
              </div>
              <Link
                to="/products"
                className="group inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0E3A23] hover:text-[#4E7D2A] transition-colors shrink-0"
              >
                <span>Explore Full Portfolio</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Approach Dark Banner */}
      <section className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 py-10 sm:py-16">
        <Reveal variant="scale">
          <div className="relative overflow-hidden rounded-2xl bg-[#0E3A23] text-white shadow-sm group">
            {/* Ambient living emerald glow inside dark banner */}
            <div
              className="pointer-events-none absolute -left-16 -top-16 w-72 h-72 rounded-full bg-[#4E7D2A] blur-3xl animate-approach-glow"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 p-6 sm:p-12 lg:p-14 relative z-10 order-2 lg:order-1">
                <p className="text-[11px] sm:text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#9BC47D] mb-1.5 sm:mb-2">
                  Our Approach
                </p>
                <h2 className="text-[24px] sm:text-[34px] font-bold leading-tight tracking-tight">
                  Committed to Quality, Driven by Care.
                </h2>
                <p className="mt-3 sm:mt-4 text-[14.5px] sm:text-[16px] text-white/85 leading-relaxed max-w-[520px]">
                  A science-led Pharmaceutical Marketing approach ensuring the right formulations
                  support the right HealthCare Professionals reliably and safely.
                </p>
                <div className="mt-5 sm:mt-6">
                  <Link
                    to="/therapeutic-areas"
                    className="glass-dark btn-sheen group/btn w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-[13.5px] font-semibold text-white hover:bg-white hover:text-[#0E3A23] active:scale-[0.98] transition-all"
                  >
                    <span>Explore Therapeutic Areas</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 relative h-[195px] sm:h-[300px] lg:h-[360px] order-1 lg:order-2 overflow-hidden">
                <img
                  src="/images/lab-approach.jpg"
                  alt="Quality control specialist inspecting sterile pharmaceutical vials"
                  className="w-full h-full object-cover transition-transform duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0E3A23] via-[#0E3A23]/40 to-transparent hidden lg:block"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E3A23] via-[#0E3A23]/25 to-transparent lg:hidden"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Therapeutic Divisions Cards */}
      <section className="w-full bg-white border-y border-[#E5ECE2]">
        <div className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 py-10 sm:py-16">
          <Reveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <p className="text-[11px] sm:text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#4E7D2A] mb-1.5">
                Core Specialties
              </p>
              <h2 className="text-[24px] sm:text-[32px] font-bold text-[#0E3A23] leading-tight tracking-tight">
                Therapeutic Divisions
              </h2>
              <div className="mt-2.5 w-10 h-[2.5px] bg-[#4E7D2A] rounded-full" />
            </div>
            <p className="text-[13.5px] sm:text-[14.5px] text-[#5A6B60] max-w-md">
              Specialized Pharmaceutical Marketing across five focused HealthCare divisions.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
            {THERAPEUTIC_AREAS.map((area, index) => (
              <Reveal key={area.id} delay={index * 70}>
                <div className="glass-surface group h-full rounded-2xl p-4 sm:p-5 flex flex-col justify-between hover:border-[#4E7D2A]/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-350">
                  <div>
                    {/* Real division photograph */}
                    <div className="w-full aspect-[16/10] rounded-xl bg-white border border-[#E5ECE2] overflow-hidden">
                      <img
                        src={area.image}
                        alt={`${area.name} therapeutic division`}
                        className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      />
                    </div>

                    <h3 className="mt-4 text-[14.5px] font-bold uppercase tracking-[0.06em] text-[#0E3A23] text-center">
                      {area.name}
                    </h3>
                    <p className="mt-2 text-[13px] text-[#4A5D52] leading-relaxed text-center">
                      {area.shortDesc}
                    </p>
                  </div>

                  <Link
                    to={`/therapeutic-areas?area=${area.id}`}
                    className="btn-sheen mt-5 w-full min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0E3A23] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#4E7D2A] active:scale-[0.98] transition-all"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quality & Pharma Standards Band */}
      <section className="w-full bg-white border-b border-[#E5ECE2]">
        <div className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 py-10 sm:py-16">
          <Reveal className="mb-8 sm:mb-10 max-w-2xl">
            <p className="text-[11px] sm:text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#4E7D2A] mb-1.5">
              Pharma Standards &amp; Compliance
            </p>
            <h2 className="text-[24px] sm:text-[32px] font-bold text-[#0E3A23] leading-tight tracking-tight">
              Quality &amp; Safety Excellence
            </h2>
            <div className="mt-2.5 w-10 h-[2.5px] bg-[#4E7D2A] rounded-full" />
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {PHARMA_STANDARDS.map(({ title, description, Icon }, idx) => (
              <Reveal key={title} delay={idx * 80}>
                <div className="glass-surface h-full rounded-2xl p-5 sm:p-6 hover:border-[#4E7D2A]/45 hover:-translate-y-0.5 hover:shadow-md transition-all duration-300">
                  <div className="w-11 h-11 rounded-xl bg-[#EAF3E4] text-[#4E7D2A] inline-flex items-center justify-center">
                    <Icon className="w-5 h-5" strokeWidth={1.8} />
                  </div>
                  <h3 className="mt-4 text-[16px] font-bold text-[#0E3A23]">{title}</h3>
                  <p className="mt-2 text-[13.5px] text-[#4A5D52] leading-relaxed">
                    {description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Strip */}
      <section className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          <Reveal className="lg:col-span-3 flex items-end justify-between lg:block">
            <div>
              <h2 className="text-[24px] sm:text-[28px] font-bold text-[#0E3A23] leading-tight tracking-tight">
                Featured <span className="sm:hidden">Products</span>
                <span className="hidden sm:inline">
                  <br />
                  Products
                </span>
              </h2>
              <div className="mt-2.5 sm:mt-3 w-10 h-[2.5px] bg-[#4E7D2A] rounded-full" />
              <p className="mt-2.5 sm:mt-3 text-[13.5px] text-[#5A6B60] hidden sm:block">
                A curated selection from our pharmaceutical portfolio.
              </p>
            </div>
            <Link
              to="/products"
              className="group lg:mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0E3A23] hover:text-[#4E7D2A] transition-colors shrink-0 pb-1 lg:pb-0"
            >
              <span>View Catalog</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </Reveal>

          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-6">
            {featuredProducts.map((product, idx) => (
              <Reveal key={product.id} delay={idx * 100}>
                <Link
                  to={`/products/${product.id}`}
                  className="glass-surface group rounded-2xl overflow-hidden hover:border-[#4E7D2A]/50 hover:shadow-lg hover:-translate-y-1.5 active:scale-[0.99] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-row sm:flex-col items-center sm:items-stretch h-full"
                >
                  <div className="bg-white w-28 h-24 sm:w-full sm:h-auto sm:aspect-[4/3] overflow-hidden relative shrink-0 border-r sm:border-r-0 sm:border-b border-[#EDF2EA] flex items-center justify-center p-1.5 sm:p-2">
                    <img
                      src={product.image}
                      alt={`${product.name} pharmaceutical packaging`}
                      className="w-full h-full object-contain group-hover:scale-[1.05] transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    />
                    <span className="glass-pill hidden sm:inline-block absolute top-3 left-3 rounded-full px-2.5 py-1 text-[11px] font-semibold text-[#4E7D2A]">
                      {product.areaName}
                    </span>
                  </div>

                  <div className="flex-1 p-3.5 sm:p-4 flex items-center justify-between gap-3">
                    <div>
                      <span className="sm:hidden inline-block text-[10.5px] font-semibold text-[#4E7D2A] uppercase tracking-wider mb-0.5">
                        {product.areaName}
                      </span>
                      <h3 className="text-[15px] sm:text-[15.5px] font-bold text-[#0E3A23] group-hover:text-[#4E7D2A] transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-[12px] sm:text-[12.5px] text-[#5A6B60] mt-0.5">
                        {product.dosageForm} &middot; {product.strength}
                      </p>
                    </div>
                    <span className="w-8 h-8 rounded-full bg-[#EAF3E4] text-[#0E3A23] inline-flex items-center justify-center shrink-0 group-hover:bg-[#0E3A23] group-hover:text-white transition-all duration-300">
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
