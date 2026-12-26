import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertTriangle, ArrowRight, Search } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { Reveal } from '../components/Reveal';
import {
  PRODUCTS,
  THERAPEUTIC_AREAS,
  getProductsForArea,
  type TherapeuticAreaId,
} from '../data/pharmaData';

const DOSAGE_FORMS = ['All', 'Tablets', 'Capsules', 'Gel / Topical'] as const;

export const ProductsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialArea = (searchParams.get('area') as TherapeuticAreaId | 'all') || 'all';

  const [selectedArea, setSelectedArea] = useState<string>(
    THERAPEUTIC_AREAS.some((a) => a.id === initialArea) ? initialArea : 'all'
  );
  const [selectedForm, setSelectedForm] = useState<string>('All');
  const [query, setQuery] = useState<string>('');

  const filteredProducts = useMemo(() => {
    const base =
      selectedArea === 'all'
        ? PRODUCTS
        : getProductsForArea(selectedArea as TherapeuticAreaId);
    return base.filter((p) => {
      const matchesForm = selectedForm === 'All' || p.dosageForm === selectedForm;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.genericName.toLowerCase().includes(q) ||
        p.areaIds.some((id) => id.replace('-', ' ').includes(q));
      return matchesForm && matchesQuery;
    });
  }, [selectedArea, selectedForm, query]);

  return (
    <div className="w-full">
      {/* Header Band */}
      <section className="w-full bg-white border-b border-[#E5ECE2]">
        <div className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 py-9 sm:py-14">
          <Breadcrumb current="Products" />
          <div className="max-w-3xl">
            <h1 className="text-[30px] sm:text-[44px] font-bold text-[#0E3A23] tracking-tight leading-tight">
              Product Portfolio
            </h1>
            <p className="mt-2.5 sm:mt-3 text-[14.5px] sm:text-[16px] text-[#4A5D52] leading-relaxed">
              Quality-Assured Pharmaceutical formulations marketed across Orthopedic, General
              Surgery, Urology, Nephrology, and General Medicine.
            </p>
          </div>
        </div>
      </section>

      {/* Filters & Catalog */}
      <section className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 py-8 sm:py-12">
        <div className="glass-surface rounded-2xl p-4 sm:p-5 mb-6 sm:mb-8 space-y-3.5 sm:space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 sm:gap-4">
            <div className="relative flex-1 lg:max-w-md">
              <Search className="w-4 h-4 text-[#5A6B60] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search brand, composition, or specialty..."
                aria-label="Search pharmaceutical products"
                className="w-full rounded-full border border-[#DCE6D8] bg-white pl-10 pr-4 py-2.5 text-[16px] sm:text-[14px] text-[#0E3A23] placeholder:text-[#7A8C80] focus:outline-none focus:border-[#4E7D2A] transition-colors"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0 sm:flex-wrap">
              <span className="text-[12px] sm:text-[12.5px] font-semibold text-[#5A6B60] mr-1 shrink-0">
                Form:
              </span>
              {DOSAGE_FORMS.map((form) => (
                <button
                  key={form}
                  type="button"
                  onClick={() => setSelectedForm(form)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                    selectedForm === form
                      ? 'bg-[#0E3A23] text-white'
                      : 'bg-white text-[#3D5245] border border-[#E5ECE2] hover:border-[#4E7D2A]/50'
                  }`}
                >
                  {form}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-3 border-t border-[#EDF2EA] pb-0.5 sm:pb-0 sm:flex-wrap">
            <span className="text-[12px] sm:text-[12.5px] font-semibold text-[#5A6B60] mr-1 shrink-0">
              Specialty:
            </span>
            <button
              type="button"
              onClick={() => setSelectedArea('all')}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
                selectedArea === 'all'
                  ? 'bg-[#4E7D2A] text-white border border-[#4E7D2A]'
                  : 'bg-white text-[#0E3A23] border border-[#E5ECE2] hover:border-[#4E7D2A]/50'
              }`}
            >
              All Areas
            </button>
            {THERAPEUTIC_AREAS.map((area) => (
              <button
                key={area.id}
                type="button"
                onClick={() => setSelectedArea(area.id)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
                  selectedArea === area.id
                    ? 'bg-[#4E7D2A] text-white border border-[#4E7D2A]'
                    : 'bg-white text-[#0E3A23] border border-[#E5ECE2] hover:border-[#4E7D2A]/50'
                }`}
              >
                {area.name}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-[#E5ECE2] bg-white p-10 sm:p-12 text-center">
            <p className="text-[17px] font-semibold text-[#0E3A23]">
              No matching formulations found
            </p>
            <p className="mt-1.5 text-[14px] text-[#5A6B60]">
              Try clearing a filter or searching by a different generic name.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedArea('all');
                setSelectedForm('All');
                setQuery('');
              }}
              className="mt-5 rounded-full bg-[#0E3A23] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#144D2F]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filteredProducts.map((product, idx) => (
              <Reveal key={product.id} delay={(idx % 4) * 70}>
                <Link
                  to={`/products/${product.id}`}
                  className="glass-surface h-full group rounded-2xl overflow-hidden hover:border-[#4E7D2A]/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="bg-white h-60 sm:h-auto sm:aspect-[6/5] relative overflow-hidden border-b border-[#EDF2EA] flex items-center justify-center px-3 pb-3 pt-12">
                    <img
                      src={product.image}
                      alt={`${product.name} packaging`}
                      className="w-full h-full object-contain group-hover:scale-[1.05] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    />
                    <span className="glass-pill absolute top-3 left-3 rounded-full px-2.5 py-1 text-[11px] font-semibold text-[#4E7D2A]">
                      {product.areaName}
                    </span>
                    <span className="absolute top-3 right-3 rounded-full bg-[#0E3A23] px-2.5 py-1 text-[11px] font-semibold text-white">
                      {product.dosageForm}
                    </span>
                  </div>

                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h2 className="text-[17px] sm:text-[17.5px] font-bold text-[#0E3A23] group-hover:text-[#4E7D2A] transition-colors">
                        {product.name}
                      </h2>
                      <p className="mt-1 text-[13px] font-medium text-[#4E7D2A]">
                        {product.genericName}
                      </p>
                      <p className="mt-2 text-[13.5px] text-[#4A5D52] leading-relaxed line-clamp-3">
                        {product.description}
                      </p>
                      <p className="mt-3 text-[12px] font-medium text-[#5A6B60]">
                        {product.prescriptionStatus}
                      </p>
                      {product.safetyAlert && (
                        <p className="mt-1.5 flex items-start gap-1.5 text-[12px] font-semibold text-red-800">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>Caution: {product.safetyAlert}</span>
                        </p>
                      )}
                    </div>

                    <div className="mt-4 sm:mt-5 pt-3.5 sm:pt-4 border-t border-[#EDF2EA] flex items-center justify-between gap-3">
                      <span className="text-[12px] text-[#5A6B60]">Pack: {product.packSize}</span>
                      <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0E3A23] group-hover:text-[#4E7D2A] transition-colors py-1">
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
