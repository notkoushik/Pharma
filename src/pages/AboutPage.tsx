import React, { useState } from 'react';
import { Flag, Layers, Target } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { Reveal } from '../components/Reveal';
import { JOURNEY_MILESTONES } from '../data/pharmaData';

const PILLARS = [
  {
    title: 'Our Vision',
    description: 'To be a trusted partner in advancing accessible healthcare.',
    Icon: Target,
  },
  {
    title: 'Our Mission',
    description: 'To make quality pharmaceutical products readily available through strong partnerships.',
    Icon: Flag,
  },
  {
    title: 'Our Values',
    description: 'Integrity  |  Collaboration  |  Reliability  |  Responsibility',
    Icon: Layers,
  },
];

export const AboutPage: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState(JOURNEY_MILESTONES[0].id);
  const activeIndex = Math.max(
    0,
    JOURNEY_MILESTONES.findIndex((m) => m.id === activeStageId)
  );
  const activeMilestone = JOURNEY_MILESTONES[activeIndex] ?? JOURNEY_MILESTONES[0];
  const progressPercent = (activeIndex / Math.max(1, JOURNEY_MILESTONES.length - 1)) * 100;

  return (
    <div className="w-full">
      {/* Top Split Hero */}
      <section className="relative overflow-hidden bg-white border-b border-[#E5ECE2]">
        <div className="w-full px-4 sm:px-8 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center py-8 sm:py-10 lg:py-0 lg:min-h-[360px]">
            <div className="lg:col-span-6 lg:py-12">
              <Breadcrumb current="About Us" />
              <h1 className="text-[30px] sm:text-[46px] font-bold text-[#0E3A23] tracking-tight leading-tight">
                About Us
              </h1>
              <p className="mt-3 sm:mt-4 text-[14.5px] sm:text-[16px] text-[#4A5D52] leading-relaxed max-w-[500px]">
                A pharmaceutical marketing and distribution company focused on enhancing access to
                quality medicines.
              </p>
            </div>

            <div className="lg:col-span-6 lg:self-stretch lg:-mr-14 xl:-mr-20">
              <div className="h-[210px] sm:h-[300px] lg:h-full rounded-2xl lg:rounded-none lg:rounded-tl-[72px] overflow-hidden border border-[#E5ECE2] lg:border-0">
                <img
                  src="/images/hq-building.jpg"
                  alt="Glint Pharmaceuticals glass corporate headquarters"
                  className="w-full h-full object-cover"
                />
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
              Bridging manufacturers and healthcare providers
            </h2>
            <div className="mt-2.5 sm:mt-3 w-10 h-[2.5px] bg-[#4E7D2A] rounded-full" />
            <p className="mt-4 sm:mt-5 text-[14.5px] sm:text-[15.5px] text-[#4A5D52] leading-relaxed">
              Glint Pharmaceuticals was founded with a clear focus &mdash; to bridge quality medicines
              from trusted manufacturers to healthcare providers through a responsible and
              market-focused approach.
            </p>
            <p className="mt-3.5 sm:mt-4 text-[14.5px] sm:text-[15px] text-[#5A6B60] leading-relaxed">
              With a steadfast commitment to regulatory integrity, supply chain transparency, and
              scientific engagement, we support clinicians, pharmacies, and hospital systems in
              delivering consistent patient care.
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
                <div className="h-full rounded-2xl border border-[#E5ECE2] bg-white p-5 sm:p-8 hover:border-[#4E7D2A]/50 hover:shadow-sm hover:-translate-y-0.5 transition-all duration-300">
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
          className="animate-fade-up mt-6 sm:mt-8 rounded-2xl border border-[#DCE6D8] bg-white p-5 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5 sm:gap-6 shadow-2xs"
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
