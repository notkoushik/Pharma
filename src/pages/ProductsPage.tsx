import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Info, Search, X } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { Reveal } from '../components/Reveal';
import {
  PRODUCTS,
  THERAPEUTIC_AREAS,
  type ProductItem,
  type TherapeuticAreaId,
} from '../data/pharmaData';

const DOSAGE_FORMS = ['All', 'Tablets', 'Capsules', 'Oral Suspension', 'Sterile Vial'] as const;

export const ProductsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialArea = (searchParams.get('area') as TherapeuticAreaId | 'all') || 'all';
  const highlightId = searchParams.get('highlight');

  const [selectedArea, setSelectedArea] = useState<string>(
    THERAPEUTIC_AREAS.some((a) => a.id === initialArea) ? initialArea : 'all'
  );
  const [selectedForm, setSelectedForm] = useState<string>('All');
  const [query, setQuery] = useState<string>('');
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(() => {
    if (!highlightId) return null;
    return PRODUCTS.find((p) => p.id === highlightId) ?? null;
  });

  useEffect(() => {
    if (highlightId) {
      const found = PRODUCTS.find((p) => p.id === highlightId);
      if (found) setActiveProduct(found);
    }
  }, [highlightId]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesArea = selectedArea === 'all' || p.areaId === selectedArea;
      const matchesForm = selectedForm === 'All' || p.dosageForm === selectedForm;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.genericName.toLowerCase().includes(q) ||
        p.areaName.toLowerCase().includes(q);
      return matchesArea && matchesForm && matchesQuery;
    });
  }, [selectedArea, selectedForm, query]);

  const closeModal = () => {
    setActiveProduct(null);
    if (searchParams.get('highlight')) {
      const next = new URLSearchParams(searchParams);
      next.delete('highlight');
      setSearchParams(next);
    }
  };

  return (
    <div className="w-full">
      {/* Header Band */}
      <section className="w-full bg-white border-b border-[#E5ECE2]">
        <div className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 py-9 sm:py-14">
          <Breadcrumb current="Products" />
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 sm:gap-6">
            <div className="max-w-3xl">
              <h1 className="text-[30px] sm:text-[44px] font-bold text-[#0E3A23] tracking-tight leading-tight">
                Product Portfolio
              </h1>
              <p className="mt-2.5 sm:mt-3 text-[14.5px] sm:text-[16px] text-[#4A5D52] leading-relaxed">
                Quality-assured pharmaceutical formulations distributed across Orthopedic, General
                Surgery, Urology, Nephrology, and General Medicine.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl bg-white border border-[#DCE6D8] px-3.5 py-2 text-[12px] sm:text-[12.5px] text-[#4A5D52] self-start md:self-auto">
              <Info className="w-4 h-4 text-[#4E7D2A] shrink-0" />
              <span>For licensed healthcare &amp; distribution partners</span>
            </div>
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
                <div className="glass-surface h-full group rounded-2xl overflow-hidden hover:border-[#4E7D2A]/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col">
                  <div className="bg-white h-44 sm:h-auto sm:aspect-[4/3] relative overflow-hidden border-b border-[#EDF2EA]">
                    <img
                      src="/images/product-box.jpg"
                      alt={`${product.name} packaging`}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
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
                      <h2 className="text-[17px] sm:text-[17.5px] font-bold text-[#0E3A23]">
                        {product.name}
                      </h2>
                      <p className="mt-1 text-[13px] font-medium text-[#4E7D2A]">
                        {product.genericName}
                      </p>
                      <p className="mt-2 text-[13.5px] text-[#4A5D52] leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    <div className="mt-4 sm:mt-5 pt-3.5 sm:pt-4 border-t border-[#EDF2EA] flex items-center justify-between gap-3">
                      <span className="text-[12px] text-[#5A6B60]">Pack: {product.packSize}</span>
                      <button
                        type="button"
                        onClick={() => setActiveProduct(product)}
                        className="group/btn inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0E3A23] hover:text-[#4E7D2A] transition-colors py-1"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {/* Product Specification Modal (Bottom sheet on mobile, centered dialog on sm+) */}
      {activeProduct && (
        <div
          className="animate-modal-backdrop fixed inset-0 z-50 bg-[#0E3A23]/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          onClick={closeModal}
        >
          <div
            className="animate-modal-sheet w-full max-w-xl rounded-t-3xl sm:rounded-2xl bg-white/95 backdrop-blur-xl backdrop-saturate-150 border border-[#DCE6D8] shadow-[0_24px_60px_-15px_rgba(14,58,35,0.22),inset_0_1px_0_rgba(255,255,255,1)] overflow-hidden max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-white h-44 sm:h-52 relative overflow-hidden border-b border-[#E5ECE2]">
              <img
                src="/images/product-box.jpg"
                alt={`${activeProduct.name} packaging`}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close product specification"
                className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-white text-[#0E3A23] border border-[#E5ECE2] inline-flex items-center justify-center hover:bg-[#EAF3E4]"
              >
                <X className="w-4 h-4" />
              </button>
              <span className="absolute bottom-3.5 left-4 rounded-full bg-[#0E3A23] px-3 py-1 text-[11.5px] font-semibold text-white">
                {activeProduct.areaName} &middot; {activeProduct.dosageForm}
              </span>
            </div>

            <div className="p-5 sm:p-7">
              <h2 id="product-modal-title" className="text-[22px] sm:text-[24px] font-bold text-[#0E3A23]">
                {activeProduct.name}
              </h2>
              <p className="mt-1 text-[14px] sm:text-[14.5px] font-semibold text-[#4E7D2A]">
                {activeProduct.genericName}
              </p>
              <p className="mt-3 text-[14px] sm:text-[14.5px] text-[#4A5D52] leading-relaxed">
                {activeProduct.description}
              </p>

              <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl bg-white border border-[#E5ECE2] p-4 text-[13px]">
                <div>
                  <dt className="text-[#5A6B60] font-medium">Strength</dt>
                  <dd className="text-[#0E3A23] font-semibold mt-0.5">{activeProduct.strength}</dd>
                </div>
                <div>
                  <dt className="text-[#5A6B60] font-medium">Pack Presentation</dt>
                  <dd className="text-[#0E3A23] font-semibold mt-0.5">{activeProduct.packSize}</dd>
                </div>
                <div className="sm:col-span-2 pt-2 border-t border-[#E5ECE2]">
                  <dt className="text-[#5A6B60] font-medium">Storage &amp; Handling</dt>
                  <dd className="text-[#0E3A23] mt-0.5">{activeProduct.storageCondition}</dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={closeModal}
                  className="w-full sm:w-auto min-h-[44px] rounded-full border border-[#DCE6D8] bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#3D5245] hover:bg-[#F7FAF5]"
                >
                  Close
                </button>
                <Link
                  to={`/contact?product=${encodeURIComponent(activeProduct.name)}`}
                  className="btn-sheen group w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0E3A23] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#144D2F]"
                >
                  <span>Request Trade Inquiry</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
