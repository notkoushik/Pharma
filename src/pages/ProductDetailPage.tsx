import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  Thermometer,
} from 'lucide-react';
import { PRODUCTS, PRODUCT_INFO_UPDATED } from '../data/pharmaData';
import { WhatsAppIcon, getWhatsAppUrl } from '../components/WhatsAppButton';
import { Reveal } from '../components/Reveal';

/** Shown when a detail has not been confirmed from the pack yet. */
const SEE_PACK = 'As printed on the pack';

const SpecRow: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 px-5 py-3.5">
    <dt className="text-[#5A6B60] font-medium">{label}</dt>
    <dd className="sm:col-span-2 text-[#0E3A23] font-medium">{children}</dd>
  </div>
);

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 py-20 text-center">
        <h1 className="text-[28px] font-bold text-[#0E3A23]">Product Not Found</h1>
        <p className="mt-2 text-[15px] text-[#4A5D52]">
          The requested formulation could not be found in our portfolio.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0E3A23] px-6 py-3 text-[14px] font-semibold text-white hover:bg-[#144D2F]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Products</span>
        </Link>
      </div>
    );
  }

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.areaId === product.areaId || p.featured)
  ).slice(0, 3);

  const whatsappUrl = getWhatsAppUrl(
    `Hello Glint Pharmaceuticals, I would like trade and availability details for ${product.name} (${product.genericName}).`
  );

  return (
    <div className="w-full bg-white">
      {/* Top Breadcrumb Bar */}
      <section className="w-full bg-white border-b border-[#E5ECE2]">
        <div className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 py-4 sm:py-5">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[13px] text-[#5A6B60]">
            <Link to="/" className="hover:text-[#0E3A23] font-medium transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#8AA090]" />
            <Link to="/products" className="hover:text-[#0E3A23] font-medium transition-colors">
              Products
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#8AA090]" />
            <span className="text-[#0E3A23] font-semibold">{product.name}</span>
          </nav>
        </div>
      </section>

      {/* Main Product Showcase */}
      <section className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left: Clean Full Unclipped Packshot */}
          <div className="lg:col-span-6 lg:sticky lg:top-[100px]">
            <div className="glass-surface rounded-3xl p-4 sm:p-8 bg-white flex items-center justify-center">
              <div className="w-full aspect-[4/3] bg-white flex items-center justify-center">
                <img
                  src={product.image}
                  alt={`${product.name} (${product.genericName}) official packshot`}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-[12px] text-[#4A5D52]">
              {product.manufacturer && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF3E4] px-3.5 py-1.5 font-semibold text-[#0E3A23]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#4E7D2A]" />
                  {product.manufacturer.certification} Manufacturer
                </span>
              )}
              {product.storageCondition.includes('below 25°C') && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6D8] bg-white px-3.5 py-1.5 font-medium text-[#3D5245]">
                  <Thermometer className="w-3.5 h-3.5 text-[#4E7D2A]" />
                  Store Below 25°C
                </span>
              )}
            </div>
          </div>

          {/* Right: Complete Pharmaceutical Details */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <Link
                to={`/therapeutic-areas?area=${product.areaId}`}
                className="rounded-full bg-[#EAF3E4] px-3 py-1 text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#0E3A23] hover:bg-[#4E7D2A] hover:text-white transition-colors"
              >
                {product.areaName}
              </Link>
              <span className="rounded-full bg-[#0E3A23] px-3 py-1 text-[11.5px] font-semibold text-white">
                {product.dosageForm}
              </span>
              <span className="rounded-full border border-[#DCE6D8] bg-white px-3 py-1 text-[11.5px] font-medium text-[#4A5D52]">
                {product.prescriptionStatus}
              </span>
            </div>

            <h1 className="text-[32px] sm:text-[42px] font-bold text-[#0E3A23] tracking-tight leading-tight">
              {product.name}
            </h1>
            <p className="mt-2 text-[16px] sm:text-[18px] font-semibold text-[#4E7D2A] leading-snug">
              {product.genericName}
            </p>
            <p className="mt-4 text-[15px] sm:text-[16px] text-[#4A5D52] leading-relaxed">
              {product.description}
            </p>
            {product.activeRoles && (
              <dl className="mt-3 space-y-2 text-[15px] sm:text-[16px] text-[#4A5D52] leading-relaxed">
                {product.activeRoles.map(({ name, role }) => (
                  <div key={name}>
                    <dt className="inline font-semibold text-[#0E3A23]">{name}: </dt>
                    <dd className="inline">{role}</dd>
                  </div>
                ))}
              </dl>
            )}

            {product.safetyAlert && (
              <div
                role="note"
                className="mt-4 inline-flex items-start gap-2 rounded-xl border border-amber-200/80 bg-amber-50/45 px-3.5 py-2 text-[#635026]"
              >
                <AlertTriangle
                  className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-700/80"
                  aria-hidden="true"
                />
                <p className="text-[12.5px] leading-snug">
                  <strong className="font-semibold">Caution:</strong> {product.safetyAlert}
                </p>
              </div>
            )}

            {/* Primary Inquiry CTAs */}
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <Link
                to={`/contact?product=${encodeURIComponent(product.name)}`}
                className="btn-sheen group flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0E3A23] px-6 py-3 text-[14.5px] font-semibold text-white hover:bg-[#144D2F] transition-all"
              >
                <span>Request Trade Inquiry</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-[14.5px] font-semibold text-white hover:bg-[#1EBE5D] transition-all"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Inquire on WhatsApp</span>
              </a>
            </div>

            {/* Specification Table */}
            <div className="mt-9">
              <h2 className="text-[13px] font-bold uppercase tracking-[0.1em] text-[#4E7D2A] mb-3">
                Product Specifications
              </h2>
              <dl className="glass-surface rounded-2xl divide-y divide-[#EDF2EA] overflow-hidden text-[14px]">
                <SpecRow label="Brand Name">{product.name}</SpecRow>
                <SpecRow label="Generic Name">{product.genericName}</SpecRow>
                <SpecRow label="Composition">
                  {product.compositionBasis && (
                    <p className="mb-1.5 font-normal text-[#4A5D52]">{product.compositionBasis}:</p>
                  )}
                  <ul className="space-y-1.5">
                    {product.composition.map((item) => (
                      <li key={item.ingredient} className="flex items-start justify-between gap-4">
                        <span>
                          {item.ingredient}
                          {item.note && (
                            <span className="block text-[13px] font-normal text-[#4A5D52]">
                              {item.note}
                            </span>
                          )}
                        </span>
                        {item.amount && (
                          <span className="shrink-0 font-semibold">{item.amount}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </SpecRow>
                <SpecRow label="Strength">{product.strength ?? SEE_PACK}</SpecRow>
                <SpecRow label="Dosage Form">{product.dosageForm}</SpecRow>
                <SpecRow label="Pack Presentation">{product.packSize}</SpecRow>
                <SpecRow label="Colours">{product.colours ?? SEE_PACK}</SpecRow>
                <SpecRow label="Dosage">{product.dosage}</SpecRow>
                <SpecRow label="Storage &amp; Handling">{product.storageCondition}</SpecRow>
                <SpecRow label="Manufactured By">
                  {product.manufacturer ? (
                    <>
                      {product.manufacturer.name}
                      <span className="block text-[13px] font-normal text-[#4A5D52]">
                        {product.manufacturer.address}
                      </span>
                      <span className="block text-[13px] font-normal text-[#4A5D52]">
                        Mfg. Lic. No. {product.manufacturer.licence}
                      </span>
                    </>
                  ) : (
                    SEE_PACK
                  )}
                </SpecRow>
                <SpecRow label="Marketed By">
                  Glint Pharmaceuticals
                  <span className="block text-[13px] font-normal text-[#4A5D52]">
                    D.No : 6-1/10, Sai Ram Nagar Colony, Kistareddypet, Ameenpur, Patancheruvu,
                    Sangareddy, Hyderabad &ndash; 502032
                  </span>
                </SpecRow>
              </dl>
            </div>

            {/* Cautions */}
            <div className="mt-8 rounded-2xl border border-amber-200/75 bg-amber-50/25 p-4 sm:p-5">
              <h2 className="flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.08em] text-[#6B5628]">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-700/80" aria-hidden="true" />
                Cautions
              </h2>
              <ul className="mt-2.5 list-disc pl-5 space-y-1.5 text-[13px] text-[#3D5245] leading-relaxed">
                {product.safetyAlert && (
                  <li className="font-medium text-[#635026]">{product.safetyAlert}</li>
                )}
                {product.cautions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-4 pt-3.5 border-t border-[#EDF2EA] text-[13px] text-[#4A5D52] leading-relaxed">
                Adverse reactions, precautions, and contraindications are set out in the full
                prescribing information, available to HealthCare Professionals{' '}
                <Link
                  to={`/contact?product=${encodeURIComponent(product.name)}`}
                  className="font-semibold text-[#0E3A23] underline underline-offset-4 hover:text-[#4E7D2A]"
                >
                  on request
                </Link>
                .
              </p>
            </div>

            {/* Clinical Indications & Key Benefits */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="glass-surface rounded-2xl p-5">
                <h3 className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#4E7D2A]">
                  Clinical Indications
                </h3>
                <ul className="mt-3 space-y-2.5 text-[13.5px] text-[#3D5245]">
                  {product.indications.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#4E7D2A] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-surface rounded-2xl p-5">
                <h3 className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#4E7D2A]">
                  Key Advantages
                </h3>
                <ul className="mt-3 space-y-2.5 text-[13.5px] text-[#3D5245]">
                  {product.keyBenefits.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#4E7D2A] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-6 text-[12px] text-[#5A6B60] leading-relaxed border-t border-[#EDF2EA] pt-4">
              <strong>Disclaimer:</strong> Product information presented here is for reference by
              HealthCare Professionals and Pharmacies. Always use strictly as directed by a
              Registered Medical Practitioner. Product information last updated:{' '}
              {PRODUCT_INFO_UPDATED}.
            </p>
          </div>
        </div>
      </section>

      {/* Related Formulations */}
      <section className="w-full bg-white border-t border-[#E5ECE2] px-4 sm:px-8 lg:px-14 xl:px-20 py-12 sm:py-16">
        <div className="flex items-end justify-between gap-4 mb-7">
          <div>
            <h2 className="text-[22px] sm:text-[26px] font-bold text-[#0E3A23] tracking-tight">
              Related Formulations
            </h2>
            <div className="mt-2 w-10 h-[2.5px] bg-[#4E7D2A] rounded-full" />
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0E3A23] hover:text-[#4E7D2A]"
          >
            <span>All Products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {relatedProducts.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 80}>
              <Link
                to={`/products/${item.id}`}
                className="glass-surface group h-full rounded-2xl overflow-hidden flex flex-col hover:border-[#4E7D2A]/50 hover:shadow-md hover:-translate-y-1 transition-all"
              >
                <div className="bg-white aspect-[4/3] p-3 flex items-center justify-center border-b border-[#EDF2EA]">
                  <img
                    src={item.image}
                    alt={`${item.name} packaging`}
                    className="w-full h-full object-contain group-hover:scale-[1.04] transition-transform duration-500"
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#4E7D2A]">
                      {item.areaName}
                    </p>
                    <h3 className="text-[16px] font-bold text-[#0E3A23] mt-0.5">{item.name}</h3>
                    <p className="text-[12.5px] text-[#5A6B60]">{item.dosageForm} &middot; {item.packSize}</p>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-[#EAF3E4] text-[#0E3A23] inline-flex items-center justify-center shrink-0 group-hover:bg-[#0E3A23] group-hover:text-white transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
};
