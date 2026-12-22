import React from 'react';
import { AlertCircle, Mail, Phone, ShieldCheck, ThermometerSnowflake, FileCheck2 } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { WhatsAppIcon, getWhatsAppUrl } from '../components/WhatsAppButton';

interface CompliancePageProps {
  section: 'quality' | 'privacy' | 'terms';
}

const OFFICIAL_EMAIL = 'glintpharmaceuticals@gmail.com';
const OFFICIAL_PHONE = '+91 8688353005';

export const CompliancePage: React.FC<CompliancePageProps> = ({ section }) => {
  if (section === 'privacy') {
    return (
      <div className="w-full bg-white">
        <section className="w-full bg-white border-b border-[#E5ECE2]">
          <div className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 py-9 sm:py-14">
            <Breadcrumb current="Privacy Policy" />
            <h1 className="text-[30px] sm:text-[42px] font-bold text-[#0E3A23] tracking-tight">
              Privacy Policy
            </h1>
            <p className="mt-2.5 text-[14.5px] sm:text-[15.5px] text-[#4A5D52] max-w-2xl">
              How Glint Pharmaceuticals handles contact and inquiry information shared through our website.
            </p>
          </div>
        </section>

        <section className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 py-10 sm:py-14 max-w-4xl space-y-6 text-[14.5px] sm:text-[15px] text-[#4A5D52] leading-relaxed">
          <div>
            <h2 className="text-[19px] font-bold text-[#0E3A23] mb-2">1. Information We Collect</h2>
            <p>
              When you submit a trade or product inquiry on our website, we only receive the contact details you voluntarily share—such as your name, organization, email address, phone number, and message—to respond to your request.
            </p>
          </div>
          <div>
            <h2 className="text-[19px] font-bold text-[#0E3A23] mb-2">2. How We Use Information</h2>
            <p className="mt-2.5 text-[14.5px] sm:text-[15px] text-[#4A5D52] leading-relaxed">
              Inquiry information is used solely to communicate regarding product availability, institutional orders, regulatory documentation, or safety/pharmacovigilance queries. We do not sell or share personal information with third-party marketers.
            </p>
          </div>
          <div>
            <h2 className="text-[19px] font-bold text-[#0E3A23] mb-2">3. External Links &amp; WhatsApp</h2>
            <p>
              Clicking WhatsApp or email links redirects you to those third-party services governed by their respective privacy policies.
            </p>
          </div>
          <div>
            <h2 className="text-[19px] font-bold text-[#0E3A23] mb-2">4. Contact Us</h2>
            <p>
              For any privacy-related request, contact{' '}
              <a href={`mailto:${OFFICIAL_EMAIL}`} className="font-semibold text-[#0E3A23] underline underline-offset-4">
                {OFFICIAL_EMAIL}
              </a>{' '}
              or call{' '}
              <a href="tel:+918688353005" className="font-semibold text-[#0E3A23] underline underline-offset-4">
                {OFFICIAL_PHONE}
              </a>.
            </p>
          </div>
        </section>
      </div>
    );
  }

  if (section === 'terms') {
    return (
      <div className="w-full bg-white">
        <section className="w-full bg-white border-b border-[#E5ECE2]">
          <div className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 py-9 sm:py-14">
            <Breadcrumb current="Terms of Use" />
            <h1 className="text-[30px] sm:text-[42px] font-bold text-[#0E3A23] tracking-tight">
              Terms of Use
            </h1>
            <p className="mt-2.5 text-[14.5px] sm:text-[15.5px] text-[#4A5D52] max-w-2xl">
              Terms governing the use of product and corporate information published by Glint Pharmaceuticals.
            </p>
          </div>
        </section>

        <section className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 py-10 sm:py-14 max-w-4xl space-y-6 text-[14.5px] sm:text-[15px] text-[#4A5D52] leading-relaxed">
          <div>
            <h2 className="text-[19px] font-bold text-[#0E3A23] mb-2">1. Medical &amp; Prescription Disclaimer</h2>
            <p>
              Product details on this website are intended strictly for informational reference by Registered Medical Practitioners (RMPs), hospitals, and pharmacies. They are not a substitute for professional medical advice, diagnosis, or treatment. Prescription medicines must only be dispensed against a valid prescription from a qualified physician.
            </p>
          </div>
          <div>
            <h2 className="text-[19px] font-bold text-[#0E3A23] mb-2">2. Product Availability &amp; Packaging</h2>
            <p>
              Images, pack presentations, and specifications shown are representative of approved formulations marketed by Glint Pharmaceuticals. Exact batch details, MRP, expiry, and prescribing information are governed by the approved physical product carton and package insert.
            </p>
          </div>
          <div>
            <h2 className="text-[19px] font-bold text-[#0E3A23] mb-2">3. Intellectual Property</h2>
            <p>
              The Glint Pharmaceuticals name, GP emblem, brand marks, and website materials are proprietary to Glint Pharmaceuticals and may not be reproduced without written permission.
            </p>
          </div>
          <div>
            <h2 className="text-[19px] font-bold text-[#0E3A23] mb-2">4. Jurisdiction</h2>
            <p>
              These terms are governed by the laws of India, with corporate operations based in Sangareddy, Hyderabad, Telangana.
            </p>
          </div>
        </section>
      </div>
    );
  }

  const adrWhatsapp = getWhatsAppUrl(
    'Hello Glint Pharmaceuticals, I would like to report a product safety / adverse drug reaction (ADR) or quality query.'
  );

  return (
    <div className="w-full bg-white">
      <section className="w-full bg-white border-b border-[#E5ECE2]">
        <div className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 py-9 sm:py-14">
          <Breadcrumb current="Quality & Compliance" />
          <div className="max-w-3xl">
            <h1 className="text-[30px] sm:text-[42px] font-bold text-[#0E3A23] tracking-tight leading-tight">
              Quality, Compliance &amp; Pharmacovigilance
            </h1>
            <p className="mt-2.5 text-[15px] sm:text-[16px] text-[#4A5D52] leading-relaxed">
              Our commitment to patient safety, WHO-GMP partner sourcing, quality storage standards, and transparent adverse event reporting.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 py-10 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {[
            {
              title: 'WHO-GMP & ISO 9001:2015 Partners',
              desc: 'All marketed formulations are manufactured by certified partner facilities adhering to WHO-GMP and ISO quality standards.',
              Icon: ShieldCheck,
            },
            {
              title: 'Temperature-Controlled Storage',
              desc: 'Products are stored under controlled conditions below 25°C, protected from moisture and direct sunlight.',
              Icon: ThermometerSnowflake,
            },
            {
              title: 'Batch Traceability & CoA',
              desc: 'Every dispatched lot carries full batch numbering, manufacturing/expiry control, and supporting Certificate of Analysis documentation.',
              Icon: FileCheck2,
            },
          ].map(({ title, desc, Icon }) => (
            <div key={title} className="glass-surface rounded-2xl p-6">
              <div className="w-11 h-11 rounded-xl bg-[#EAF3E4] text-[#4E7D2A] inline-flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <h2 className="mt-4 text-[17.5px] font-bold text-[#0E3A23]">{title}</h2>
              <p className="mt-2 text-[14px] text-[#4A5D52] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* Dedicated Pharmacovigilance / ADR Reporting Card */}
        <div className="rounded-2xl bg-[#0E3A23] text-white p-6 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-[11.5px] font-semibold uppercase tracking-wider text-[#9BC47D]">
                <AlertCircle className="w-4 h-4" />
                <span>Pharmacovigilance &amp; Drug Safety</span>
              </div>
              <h2 className="mt-4 text-[24px] sm:text-[30px] font-bold tracking-tight">
                Report an Adverse Drug Reaction (ADR) or Quality Complaint
              </h2>
              <p className="mt-3 text-[14.5px] sm:text-[15.5px] text-white/85 leading-relaxed">
                Patient safety is our highest priority. Healthcare professionals, pharmacists, and patients may report any suspected adverse event, side effect, or product quality concern directly to our safety desk.
              </p>
              <p className="mt-3 text-[13px] text-white/75">
                Please include product name, batch number (if available), brief event description, and your contact details so our team can follow up promptly.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <a
                href={`mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent('Pharmacovigilance / ADR Report — Glint Pharmaceuticals')}`}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-[14px] font-semibold text-[#0E3A23] hover:bg-[#EAF3E4] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span className="truncate">{OFFICIAL_EMAIL}</span>
              </a>
              <a
                href="tel:+918688353005"
                className="glass-dark w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[14px] font-semibold text-white hover:bg-white/20 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{OFFICIAL_PHONE}</span>
              </a>
              <a
                href={adrWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-[14px] font-semibold text-white hover:bg-[#1EBE5D] transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Report on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
