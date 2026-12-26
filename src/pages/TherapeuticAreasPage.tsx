import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertTriangle, ArrowRight, CheckCircle2, PackageCheck } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { TherapeuticAreaIcon } from '../components/Icons';
import { THERAPEUTIC_AREAS, getProductsForArea, type TherapeuticAreaId } from '../data/pharmaData';

export const TherapeuticAreasPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get('area') as TherapeuticAreaId | null;
  const isValidParam = THERAPEUTIC_AREAS.some((a) => a.id === initialParam);
  const [selectedId, setSelectedId] = useState<TherapeuticAreaId>(
    isValidParam && initialParam ? initialParam : THERAPEUTIC_AREAS[0].id
  );

  useEffect(() => {
    const param = searchParams.get('area') as TherapeuticAreaId | null;
    if (param && THERAPEUTIC_AREAS.some((a) => a.id === param)) {
      setSelectedId(param);
    }
  }, [searchParams]);

  const selectArea = (id: TherapeuticAreaId) => {
    setSelectedId(id);
    setSearchParams({ area: id });
  };

  const activeArea =
    THERAPEUTIC_AREAS.find((a) => a.id === selectedId) ?? THERAPEUTIC_AREAS[0];
  const areaProducts = getProductsForArea(activeArea.id);

  return (
    <div className="w-full">
      {/* Header Band */}
      <section className="w-full bg-white border-b border-[#E5ECE2]">
        <div className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 py-9 sm:py-14">
          <Breadcrumb current="Therapeutic Areas" />
          <div className="max-w-3xl">
            <h1 className="text-[30px] sm:text-[44px] font-bold text-[#0E3A23] tracking-tight leading-tight">
              Therapeutic Areas
            </h1>
            <p className="mt-2.5 sm:mt-3 text-[14.5px] sm:text-[16px] text-[#4A5D52] leading-relaxed">
              Focused Pharmaceutical Marketing of Quality-Assured formulations across five core
              clinical specialties: Orthopedic, General Surgery, Urology, Nephrology, and General
              Medicine.
            </p>
          </div>
        </div>
      </section>

      {/* Selector Strip (horizontal swipe on mobile, 5-column grid on desktop) */}
      <section className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 py-8 sm:py-12">
        <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-3 -mx-4 px-4 pb-2 lg:mx-0 lg:px-0 lg:pb-0 lg:grid lg:grid-cols-5 lg:gap-4">
          {THERAPEUTIC_AREAS.map((area) => {
            const active = area.id === activeArea.id;
            return (
              <button
                key={area.id}
                type="button"
                onClick={() => selectArea(area.id)}
                className={`snap-start shrink-0 w-[180px] sm:w-[210px] lg:w-auto text-left rounded-2xl p-4 sm:p-5 border transition-all flex flex-col gap-2.5 sm:gap-3 ${
                  active
                    ? 'bg-[#0E3A23] text-white border-[#0E3A23] shadow-sm'
                    : 'bg-white text-[#0E3A23] border-[#E5ECE2] hover:border-[#4E7D2A]/50 hover:bg-[#F7FAF5]'
                }`}
              >
                <div
                  className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center ${
                    active ? 'bg-white/15 text-white' : 'bg-[#EAF3E4] text-[#4E7D2A]'
                  }`}
                >
                  <TherapeuticAreaIcon id={area.id} className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h2
                    className={`text-[14.5px] sm:text-[15.5px] font-bold ${
                      active ? 'text-white' : 'text-[#0E3A23]'
                    }`}
                  >
                    {area.name}
                  </h2>
                  <p
                    className={`mt-1 text-[12px] sm:text-[12.5px] leading-snug line-clamp-2 ${
                      active ? 'text-white/80' : 'text-[#5A6B60]'
                    }`}
                  >
                    {area.shortDesc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Therapeutic Area Detail Panel */}
        <div
          key={activeArea.id}
          className="glass-surface animate-fade-up mt-6 sm:mt-8 rounded-2xl p-5 sm:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 items-start">
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-[#E5ECE2] bg-white mb-6">
                <img
                  src={activeArea.image}
                  alt={`${activeArea.name} clinical specialty`}
                  className="w-full h-[200px] sm:h-[260px] object-cover"
                />
              </div>

              <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF3E4] px-3.5 py-1 text-[12px] font-semibold text-[#0E3A23]">
                <TherapeuticAreaIcon id={activeArea.id} className="w-4 h-4 text-[#4E7D2A]" />
                <span>{activeArea.name} Division</span>
              </div>

              <h3 className="mt-3.5 sm:mt-4 text-[24px] sm:text-[32px] font-bold text-[#0E3A23] tracking-tight">
                {activeArea.name}
              </h3>
              <p className="mt-2.5 sm:mt-3 text-[14.5px] sm:text-[15.5px] text-[#4A5D52] leading-relaxed">
                {activeArea.overview}
              </p>

              {/* Common Conditions Addressed */}
              <div className="mt-5">
                <h4 className="text-[12px] font-bold uppercase tracking-wider text-[#4E7D2A] mb-2.5">
                  Conditions Addressed
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeArea.conditions.map((cond) => (
                    <span
                      key={cond}
                      className="rounded-full bg-white border border-[#DCE6D8] px-3 py-1 text-[12.5px] font-medium text-[#0E3A23]"
                    >
                      {cond}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 sm:mt-7 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                <div>
                  <h4 className="text-[12.5px] sm:text-[13px] font-bold uppercase tracking-wider text-[#4E7D2A]">
                    Clinical Focus
                  </h4>
                  <ul className="mt-2.5 sm:mt-3 space-y-2 text-[13.5px] sm:text-[14px] text-[#3D5245]">
                    {activeArea.clinicalFocus.map((item, idx) => (
                      <li
                        key={item}
                        style={{ animationDelay: `${idx * 65}ms` }}
                        className="animate-fade-up flex items-start gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#4E7D2A] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-[12.5px] sm:text-[13px] font-bold uppercase tracking-wider text-[#4E7D2A]">
                    Dosage Formulations
                  </h4>
                  <ul className="mt-2.5 sm:mt-3 space-y-2 text-[13.5px] sm:text-[14px] text-[#3D5245]">
                    {activeArea.formulations.map((item, idx) => (
                      <li
                        key={item}
                        style={{ animationDelay: `${(idx + 1) * 65}ms` }}
                        className="animate-fade-up flex items-start gap-2"
                      >
                        <PackageCheck className="w-4 h-4 text-[#4E7D2A] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#EDF2EA] text-[13px] sm:text-[13.5px] text-[#5A6B60]">
                <span className="font-semibold text-[#0E3A23]">Healthcare Reach: </span>
                {activeArea.partnerCoverage}
              </div>
            </div>

            {/* Associated Products */}
            <div className="lg:col-span-5 rounded-2xl bg-white border border-[#E5ECE2] p-4 sm:p-6">
              <div className="flex items-center justify-between gap-2 mb-3.5 sm:mb-4">
                <h4 className="text-[14.5px] sm:text-[15.5px] font-bold text-[#0E3A23]">
                  Key Formulations in {activeArea.name}
                </h4>
                <Link
                  to={`/products?area=${activeArea.id}`}
                  className="text-[12.5px] font-semibold text-[#4E7D2A] hover:text-[#0E3A23] inline-flex items-center gap-1 shrink-0"
                >
                  <span>View All</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="space-y-3">
                {areaProducts.length === 0 ? (
                  <div className="rounded-xl bg-white border border-dashed border-[#C8D9C0] p-5 text-center">
                    <p className="text-[14.5px] font-bold text-[#0E3A23]">
                      Portfolio Expanding
                    </p>
                    <p className="mt-1.5 text-[13px] text-[#4A5D52] leading-relaxed">
                      Upcoming {activeArea.name} formulations are currently in
                      pipeline. Contact our desk for upcoming launches and institutional inquiries.
                    </p>
                  </div>
                ) : (
                  areaProducts.map((product, idx) => (
                    <Link
                      key={product.id}
                      to={`/products/${product.id}`}
                      style={{ animationDelay: `${idx * 80}ms` }}
                      className="animate-fade-up flex items-center gap-3.5 rounded-xl bg-white border border-[#E5ECE2] p-3 sm:p-3.5 hover:border-[#4E7D2A]/50 hover:-translate-y-0.5 hover:shadow-sm transition-all"
                    >
                      <div className="w-20 h-16 sm:w-24 sm:h-18 shrink-0 rounded-lg bg-white border border-[#EDF2EA] p-1 flex items-center justify-center overflow-hidden">
                        <img
                          src={product.image}
                          alt={`${product.name} packaging`}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-[14.5px] sm:text-[15px] font-bold text-[#0E3A23] truncate">
                              {product.name}
                            </p>
                            <p className="text-[12px] text-[#4A5D52] mt-0.5 line-clamp-2">
                              {product.genericName}
                            </p>
                          </div>
                          <span className="shrink-0 rounded-full bg-[#EAF3E4] px-2.5 py-0.5 text-[11px] font-semibold text-[#0E3A23]">
                            {product.dosageForm}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[11.5px] text-[#5A6B60]">Pack: {product.packSize}</p>
                        {product.safetyAlert && (
                          <p className="mt-1 flex items-start gap-1.5 text-[11.5px] font-semibold text-red-800">
                            <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Caution: {product.safetyAlert}</span>
                          </p>
                        )}
                      </div>
                    </Link>
                  ))
                )}
              </div>

              <div className="mt-5">
                <Link
                  to={`/contact?area=${activeArea.id}`}
                  className="btn-sheen group w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0E3A23] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#144D2F] transition-all"
                >
                  <span>Inquire About {activeArea.name} Supply</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
