import React, { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Flag, Layers, Target } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { Reveal } from '../components/Reveal';
import { JOURNEY_MILESTONES } from '../data/pharmaData';

const PILLARS = [
  {
    title: 'Our Vision',
    description:
      'To drive long-term growth and brand leadership across the Pharmaceutical Industry through trust, Quality, and a strong commitment to HealthCare.',
    Icon: Target,
  },
  {
    title: 'Our Mission',
    description:
      "To deliver high-Quality, safe, effective, and affordable Pharmaceutical products that improve people's lives. We are committed to ethical Marketing practices, continuous innovation, and strong customer satisfaction.",
    Icon: Flag,
  },
  {
    title: 'Our Values',
    description: 'Integrity  |  Collaboration  |  Reliability  |  Responsibility',
    Icon: Layers,
  },
];

const MARKETING_PILLARS = [
  {
    title: 'Scientific Brand Positioning',
    description:
      'Evidence-led Pharmaceutical Marketing aligned with real clinical needs and specialist prescribing protocols.',
  },
  {
    title: 'Specialist Engagement',
    description:
      'Focused detailing across Orthopedic, General Surgery, Urology, Nephrology, and General Medicine divisions.',
  },
  {
    title: 'Quality-Assured Portfolio',
    description:
      'Formulations backed by clear clinical composition, pack standards, and safety documentation.',
  },
  {
    title: 'Responsive Field Support',
    description:
      'Direct coordination with Hospitals, Clinics, and Pharmacies across the HealthCare Industry.',
  },
];

const SHOWCASE_SLIDES = [
  {
    src: '/images/about-pharma-lab.jpg',
    alt: 'Pharmaceutical scientists examining sterile flasks in a bright modern laboratory',
    eyebrow: 'Quality Assurance',
    title: 'Quality-Assured Formulations',
  },
  {
    src: '/images/about-coldchain-hub.jpg',
    alt: 'Temperature-controlled pharmaceutical storage facility',
    eyebrow: 'Quality Handling',
    title: 'Temperature-Controlled Storage',
  },
  {
    src: '/images/about-quality-capsules.jpg',
    alt: 'Green and white pharmaceutical capsules alongside sterile glass vials',
    eyebrow: 'Therapeutic Portfolio',
    title: 'Precision Across Five Specialties',
  },
  {
    src: '/images/about-medical-team.jpg',
    alt: 'Doctors and clinical pharmacists reviewing patient care plans in a sunlit hospital atrium',
    eyebrow: 'Medical Collaboration',
    title: 'Partnering With Healthcare Professionals',
  },
];

const SLIDE_INTERVAL_MS = 3000;

export const AboutPage: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [activeStageId, setActiveStageId] = useState(JOURNEY_MILESTONES[0].id);

  const activeIndex = Math.max(
    0,
    JOURNEY_MILESTONES.findIndex((m) => m.id === activeStageId)
  );
  const activeMilestone = JOURNEY_MILESTONES[activeIndex] ?? JOURNEY_MILESTONES[0];
  const progressPercent = (activeIndex / Math.max(1, JOURNEY_MILESTONES.length - 1)) * 100;

  const nextSlide = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(nextSlide, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, nextSlide]);

  const currentSlide = SHOWCASE_SLIDES[activeSlide];

  return (
    <div className="w-full">
      {/* Top Split Hero with Rotating Pharma Showcase */}
      <section className="relative overflow-hidden bg-white border-b border-[#E5ECE2]">
        <div className="w-full px-4 sm:px-8 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center py-8 sm:py-10 lg:py-0 lg:min-h-[420px]">
            <div className="lg:col-span-5 lg:py-12">
              <Breadcrumb current="About Us" />
              <h1 className="text-[30px] sm:text-[46px] font-bold text-[#0E3A23] tracking-tight leading-tight">
                About Us
              </h1>
              <p className="mt-3 sm:mt-4 text-[14.5px] sm:text-[16px] text-[#4A5D52] leading-relaxed max-w-[480px]">
                A Pharmaceutical Marketing Company focused on enhancing access to Quality Medicines
                across the HealthCare Industry.
              </p>

              {/* Subtle editorial slide indicator summary */}
              <div className="mt-6 hidden lg:flex items-center gap-3">
                <div className="flex items-center gap-2">
                  {SHOWCASE_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`View slide ${idx + 1}: ${slide.title}`}
                      className={`h-1.5 rounded-full transition-all duration-400 ${
                        idx === activeSlide
                          ? 'w-7 bg-[#0E3A23]'
                          : 'w-2 bg-[#C8D9C0] hover:bg-[#749E3E]'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[12px] font-medium text-[#5A6B60] tabular-nums">
                  0{activeSlide + 1} / 0{SHOWCASE_SLIDES.length}
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 lg:self-stretch lg:-mr-14 xl:-mr-20">
              <div
                className="relative h-[230px] sm:h-[320px] lg:h-full lg:min-h-[420px] rounded-2xl lg:rounded-none lg:rounded-tl-[72px] overflow-hidden border border-[#E5ECE2] lg:border-0 bg-white group"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                role="region"
                aria-roledescription="carousel"
                aria-label="Glint Pharmaceuticals medical and facility showcase"
              >
                {SHOWCASE_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <div
                      key={slide.src}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 transition-all duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] ${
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

                {/* Soft bottom gradient for crisp caption legibility */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0E3A23]/50 via-[#0E3A23]/15 to-transparent z-20"
                  aria-hidden="true"
                />

                {/* Glass caption pill & arrows */}
                <div className="absolute inset-x-3.5 bottom-3.5 sm:inset-x-5 sm:bottom-5 z-30 flex items-end justify-between gap-3">
                  <div
                    key={currentSlide.src}
                    className="glass-pill animate-fade-up rounded-xl sm:rounded-2xl px-3.5 py-2 sm:px-4 sm:py-2.5 max-w-[78%]"
                  >
                    <p className="text-[10px] sm:text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#4E7D2A]">
                      {currentSlide.eyebrow}
                    </p>
                    <p className="text-[13px] sm:text-[14.5px] font-semibold text-[#0E3A23] leading-snug">
                      {currentSlide.title}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={prevSlide}
                      aria-label="Previous showcase image"
                      className="glass-pill w-8 h-8 sm:w-9 sm:h-9 rounded-full inline-flex items-center justify-center text-[#0E3A23] hover:bg-white active:scale-95 transition-all"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={nextSlide}
                      aria-label="Next showcase image"
                      className="glass-pill w-8 h-8 sm:w-9 sm:h-9 rounded-full inline-flex items-center justify-center text-[#0E3A23] hover:bg-white active:scale-95 transition-all"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Auto-advance progress bar along bottom edge */}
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

              {/* Mobile / tablet dots below carousel */}
              <div className="mt-3 flex lg:hidden items-center justify-center gap-2">
                {SHOWCASE_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`View slide ${idx + 1}: ${slide.title}`}
                    className={`h-1.5 rounded-full transition-all duration-400 ${
                      idx === activeSlide
                        ? 'w-7 bg-[#0E3A23]'
                        : 'w-2 bg-[#C8D9C0] hover:bg-[#749E3E]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="w-full overflow-hidden px-4 sm:px-8 lg:px-14 xl:px-20 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 items-center">
          <Reveal variant="left" className="lg:col-span-6">
            <p className="text-[11px] sm:text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#4E7D2A] mb-1.5 sm:mb-2">
              Our Story
            </p>
            <h2 className="text-[24px] sm:text-[34px] font-bold text-[#0E3A23] tracking-tight leading-snug">
              Committed to Trusted HealthCare Access
            </h2>
            <div className="mt-2.5 sm:mt-3 w-10 h-[2.5px] bg-[#4E7D2A] rounded-full" />
            <p className="mt-4 sm:mt-5 text-[14.5px] sm:text-[15.5px] text-[#4A5D52] leading-relaxed">
              Glint Pharmaceuticals was founded with a clear focus &mdash; to make Quality Medicines
              accessible across the HealthCare Industry through a responsible and science-focused
              Marketing approach.
            </p>
            <p className="mt-3.5 sm:mt-4 text-[14.5px] sm:text-[15px] text-[#5A6B60] leading-relaxed">
              With a steadfast commitment to regulatory integrity, Quality documentation
              transparency, and scientific engagement, we support Clinicians, Hospitals, and
              Pharmacies in delivering consistent patient care.
            </p>
          </Reveal>

          <Reveal variant="scale" delay={120} className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#E5ECE2] shadow-xs bg-white group">
              <img
                src="/images/handshake-partnership.jpg"
                alt="Pharmaceutical industry partners shaking hands"
                className="w-full h-[220px] sm:h-[320px] object-cover transition-transform duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision, Mission, Values */}
      <section className="w-full bg-white border-y border-[#E5ECE2]">
        <div className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 py-10 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8">
            {PILLARS.map(({ title, description, Icon }, idx) => (
              <Reveal key={title} delay={idx * 90}>
                <div className="glass-surface h-full rounded-2xl p-5 sm:p-8 hover:border-[#4E7D2A]/50 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                  <div className="flex items-center gap-3.5 md:block">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#EAF3E4] text-[#4E7D2A] inline-flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1.7} />
                    </div>
                    <h3 className="md:mt-5 text-[17.5px] sm:text-[19px] font-bold text-[#0E3A23]">
                      {title}
                    </h3>
                  </div>
                  <p className="mt-3 md:mt-2.5 text-[14px] sm:text-[14.5px] text-[#4A5D52] leading-relaxed">
                    {description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How we work (moved here from the home page) */}
      <section className="w-full border-b border-line px-4 sm:px-8 lg:px-14 xl:px-20 py-12 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <h2 className="max-w-[14em] text-title font-bold text-primary">
              How We Build Trusted Brands in the HealthCare Industry
            </h2>
            <p className="mt-4 max-w-[30rem] text-body text-ink-soft">
              Focused, ethical Pharmaceutical Marketing built around Quality formulations, clear
              clinical communication, and dependable specialty coverage.
            </p>
          </div>
          <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {MARKETING_PILLARS.map(({ title, description }) => (
              <div key={title}>
                <dt className="text-lead font-bold text-primary">{title}</dt>
                <dd className="mt-1.5 text-body text-ink-soft">{description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Our Journey Interactive Timeline */}
      <section className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 py-10 sm:py-16">
        <div className="mb-7 sm:mb-10">
          <h2 className="text-[24px] sm:text-[32px] font-bold text-[#0E3A23] tracking-tight">
            Our Journey
          </h2>
          <p className="mt-1.5 sm:mt-2 text-[14px] sm:text-[15px] text-[#5A6B60]">
            Growing together for a healthier tomorrow. Select a stage to view milestone highlights.
          </p>
        </div>

        <div className="relative">
          <div
            className="hidden sm:block absolute top-4 left-[12.5%] right-[12.5%] h-[2px] bg-[#DCE6D8] overflow-hidden rounded-full"
            aria-hidden="true"
          >
            <div
              style={{ width: `${progressPercent}%` }}
              className="h-full bg-[#4E7D2A] transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]"
            />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6 relative z-10">
            {JOURNEY_MILESTONES.map((milestone, index) => {
              const isActive = milestone.id === activeStageId;
              const isCompleted = index < activeIndex;
              return (
                <button
                  key={milestone.id}
                  type="button"
                  onClick={() => setActiveStageId(milestone.id)}
                  className={`group flex flex-col items-center text-center focus:outline-none rounded-xl sm:rounded-none p-3 sm:p-0 border sm:border-0 transition-all duration-300 ${
                    isActive
                      ? 'bg-[#EAF3E4]/65 border-[#4E7D2A]/50 sm:bg-transparent'
                      : 'bg-white border-[#E5ECE2] sm:bg-transparent'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-[12px] font-bold transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? 'bg-[#0E3A23] border-[#0E3A23] text-white sm:scale-115 ring-4 ring-[#EAF3E4] shadow-xs'
                        : isCompleted
                          ? 'bg-[#4E7D2A] border-[#4E7D2A] text-white'
                          : 'bg-white border-[#4E7D2A] text-[#4E7D2A] group-hover:bg-[#EAF3E4]'
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span
                    className={`mt-2.5 sm:mt-3 text-[13.5px] sm:text-[14.5px] font-semibold transition-colors ${
                      isActive ? 'text-[#0E3A23]' : 'text-[#5A6B60] group-hover:text-[#0E3A23]'
                    }`}
                  >
                    {milestone.stage}
                  </span>
                  <span className="text-[11px] sm:text-[11.5px] text-[#4E7D2A] font-medium mt-0.5">
                    {milestone.period}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          key={activeMilestone.id}
          className="glass-surface animate-fade-up mt-6 sm:mt-8 rounded-2xl p-5 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5 sm:gap-6"
        >
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-[#EAF3E4] px-3 py-1 text-[11.5px] font-semibold text-[#0E3A23]">
              {activeMilestone.stage} &middot; {activeMilestone.period}
            </span>
            <h3 className="mt-3 text-[19px] sm:text-[21px] font-bold text-[#0E3A23]">
              {activeMilestone.title}
            </h3>
            <p className="mt-2 text-[14px] sm:text-[14.5px] text-[#4A5D52] leading-relaxed">
              {activeMilestone.summary}
            </p>
          </div>
          <div className="shrink-0 rounded-xl bg-white border border-[#E5ECE2] px-4 py-3.5 sm:px-5 sm:py-4 text-left md:text-right">
            <span className="block text-[11px] uppercase tracking-wider font-semibold text-[#5A6B60]">
              Key Milestone
            </span>
            <span className="block mt-1 text-[15.5px] sm:text-[16px] font-bold text-[#4E7D2A]">
              {activeMilestone.metric}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
