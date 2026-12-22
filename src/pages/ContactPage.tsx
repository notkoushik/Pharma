import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Clock, ExternalLink, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { WhatsAppIcon, getWhatsAppUrl } from '../components/WhatsAppButton';
import { THERAPEUTIC_AREAS } from '../data/pharmaData';

interface FormState {
  fullName: string;
  organization: string;
  organizationType: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const productParam = searchParams.get('product');
  const areaParam = searchParams.get('area');

  const defaultInterest = productParam
    ? `Product Inquiry: ${productParam}`
    : areaParam
      ? `Therapeutic Area: ${THERAPEUTIC_AREAS.find((a) => a.id === areaParam)?.name ?? areaParam}`
      : 'Distribution & Supply Inquiry';

  const [form, setForm] = useState<FormState>({
    fullName: '',
    organization: '',
    organizationType: 'Hospital / Clinic',
    email: '',
    phone: '',
    interest: defaultInterest,
    message: productParam
      ? `We would like distribution and trade information for ${productParam}.`
      : '',
  });

  const [error, setError] = useState<string>('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.organization.trim() || !form.email.trim()) {
      setError('Please complete your name, organization, and work email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }
    setError('');
    const refCode = `GLP-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refCode);
  };

  return (
    <div className="w-full">
      {/* Header Band */}
      <section className="w-full bg-white border-b border-[#E5ECE2]">
        <div className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 py-9 sm:py-14">
          <Breadcrumb current="Contact" />
          <div className="max-w-3xl">
            <h1 className="text-[30px] sm:text-[44px] font-bold text-[#0E3A23] tracking-tight leading-tight">
              Contact Us
            </h1>
            <p className="mt-2.5 sm:mt-3 text-[14.5px] sm:text-[16px] text-[#4A5D52] leading-relaxed">
              Connect with our pharmaceutical marketing, regional distribution, and medical supply
              teams for product inquiries and institutional coordination.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 py-8 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10">
          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="glass-surface rounded-2xl p-5 sm:p-9">
              {submittedRef ? (
                <div className="animate-fade-up py-8 text-center">
                  <div className="w-14 h-14 rounded-full bg-[#EAF3E4] text-[#4E7D2A] inline-flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h2 className="mt-5 text-[22px] sm:text-[24px] font-bold text-[#0E3A23]">
                    Inquiry Ready to Send
                  </h2>
                  <p className="mt-2.5 text-[14.5px] sm:text-[15px] text-[#4A5D52] max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-[#0E3A23]">{form.fullName}</span>.
                    Send your prepared inquiry directly via WhatsApp or Email so our team receives it immediately.
                  </p>
                  <div className="mt-5 inline-block rounded-xl bg-white border border-[#DCE6D8] px-4 py-2.5 text-[13px] text-[#0E3A23]">
                    Reference ID: <span className="font-bold text-[#4E7D2A]">{submittedRef}</span>
                  </div>
                  <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={getWhatsAppUrl(
                        `Inquiry Ref: ${submittedRef}\nName: ${form.fullName}\nOrganization: ${form.organization} (${form.organizationType})\nEmail: ${form.email}\nPhone: ${form.phone || 'N/A'}\nTopic: ${form.interest}\nMessage: ${form.message || 'Please share details.'}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-2.5 text-[14px] font-semibold text-white hover:bg-[#1EBE5D]"
                    >
                      <WhatsAppIcon className="w-5 h-5" />
                      <span>Send on WhatsApp</span>
                    </a>
                    <a
                      href={`mailto:glintpharmaceuticals@gmail.com?subject=${encodeURIComponent(
                        `[${submittedRef}] ${form.interest} — ${form.organization}`
                      )}&body=${encodeURIComponent(
                        `Name: ${form.fullName}\nOrganization: ${form.organization} (${form.organizationType})\nEmail: ${form.email}\nPhone: ${form.phone || 'N/A'}\nTopic: ${form.interest}\n\nMessage:\n${form.message || 'Please share details.'}`
                      )}`}
                      className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full bg-[#0E3A23] px-6 py-2.5 text-[14px] font-semibold text-white hover:bg-[#144D2F]"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send via Email</span>
                    </a>
                  </div>
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setForm({
                          fullName: '',
                          organization: '',
                          organizationType: 'Hospital / Clinic',
                          email: '',
                          phone: '',
                          interest: 'Distribution & Supply Inquiry',
                          message: '',
                        });
                      }}
                      className="text-[13px] font-semibold text-[#5A6B60] hover:text-[#0E3A23] underline underline-offset-4"
                    >
                      Start Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
                  <div>
                    <h2 className="text-[20px] sm:text-[22px] font-bold text-[#0E3A23]">
                      Send an Inquiry
                    </h2>
                    <p className="mt-1 text-[13.5px] sm:text-[14px] text-[#5A6B60]">
                      Share your requirements and our regional team will respond within one business day.
                    </p>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] text-red-800"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="fullName" className="block text-[13px] font-semibold text-[#0E3A23] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Dr. Ananya Sharma"
                        className="w-full rounded-xl border border-[#DCE6D8] bg-white px-4 py-2.5 text-[16px] sm:text-[14px] text-[#0E3A23] focus:outline-none focus:border-[#4E7D2A]"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="organization" className="block text-[13px] font-semibold text-[#0E3A23] mb-1.5">
                        Organization / Institution *
                      </label>
                      <input
                        id="organization"
                        type="text"
                        value={form.organization}
                        onChange={(e) => setForm({ ...form, organization: e.target.value })}
                        placeholder="Metro Care Hospital"
                        className="w-full rounded-xl border border-[#DCE6D8] bg-white px-4 py-2.5 text-[16px] sm:text-[14px] text-[#0E3A23] focus:outline-none focus:border-[#4E7D2A]"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="block text-[13px] font-semibold text-[#0E3A23] mb-1.5">
                        Work Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="procurement@metrocare.org"
                        className="w-full rounded-xl border border-[#DCE6D8] bg-white px-4 py-2.5 text-[16px] sm:text-[14px] text-[#0E3A23] focus:outline-none focus:border-[#4E7D2A]"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-[13px] font-semibold text-[#0E3A23] mb-1.5">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="Enter your contact number"
                        className="w-full rounded-xl border border-[#DCE6D8] bg-white px-4 py-2.5 text-[16px] sm:text-[14px] text-[#0E3A23] focus:outline-none focus:border-[#4E7D2A]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="organizationType" className="block text-[13px] font-semibold text-[#0E3A23] mb-1.5">
                        Organization Type
                      </label>
                      <select
                        id="organizationType"
                        value={form.organizationType}
                        onChange={(e) => setForm({ ...form, organizationType: e.target.value })}
                        className="w-full rounded-xl border border-[#DCE6D8] bg-white px-4 py-2.5 text-[16px] sm:text-[14px] text-[#0E3A23] focus:outline-none focus:border-[#4E7D2A]"
                      >
                        <option>Hospital / Clinic</option>
                        <option>Pharmacy / Retail Chain</option>
                        <option>Pharmaceutical Manufacturer</option>
                        <option>Regional Stockist / Distributor</option>
                        <option>Healthcare Professional</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="interest" className="block text-[13px] font-semibold text-[#0E3A23] mb-1.5">
                        Inquiry Topic
                      </label>
                      <input
                        id="interest"
                        type="text"
                        value={form.interest}
                        onChange={(e) => setForm({ ...form, interest: e.target.value })}
                        className="w-full rounded-xl border border-[#DCE6D8] bg-white px-4 py-2.5 text-[16px] sm:text-[14px] text-[#0E3A23] focus:outline-none focus:border-[#4E7D2A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-[13px] font-semibold text-[#0E3A23] mb-1.5">
                      Message &amp; Requirements
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your territory, therapeutic portfolio interests, or distribution needs..."
                      className="w-full rounded-xl border border-[#DCE6D8] bg-white px-4 py-2.5 text-[16px] sm:text-[14px] text-[#0E3A23] focus:outline-none focus:border-[#4E7D2A]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-sheen w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center rounded-full bg-[#0E3A23] px-7 py-3 text-[14.5px] font-semibold text-white hover:bg-[#144D2F] active:scale-[0.98] transition-all"
                  >
                    Submit Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Office & Desk Cards */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl bg-[#0E3A23] text-white p-6 sm:p-7 shadow-sm">
              <h2 className="text-[19px] sm:text-[20px] font-bold">Glint Pharmaceuticals</h2>
              <p className="mt-2 text-[13.5px] sm:text-[14px] text-white/80 leading-relaxed">
                Dedicated pharmaceutical marketing, regulatory documentation, and supply-chain
                coordination.
              </p>

              <div className="mt-6 space-y-4 text-[13.5px] sm:text-[14px]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#9BC47D] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold">Registered &amp; Corporate Office</p>
                    <p className="text-white/85 leading-relaxed mt-0.5">
                      D.No : 6-1/10, Sai Ram Nagar Colony,
                      <br />
                      Kistareddypet, Ameenpur, Patancheruvu,
                      <br />
                      Sangareddy, Hyderabad &ndash; 502032.
                    </p>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=D.No%206-1%2F10%2C%20Sai%20Ram%20Nagar%20Colony%2C%20Kistareddypet%2C%20Ameenpur%2C%20Patancheruvu%2C%20Sangareddy%2C%20Hyderabad%20502032"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#9BC47D] hover:text-white transition-colors"
                    >
                      <span>View on Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#9BC47D] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold">Contact Number</p>
                    <a
                      href="tel:+918688353005"
                      className="inline-block text-white/90 hover:text-white hover:underline underline-offset-4 mt-0.5"
                    >
                      +91 8688353005
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#9BC47D] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold">Trade &amp; Medical Desk</p>
                    <a
                      href="mailto:glintpharmaceuticals@gmail.com"
                      className="inline-block text-white/90 hover:text-white hover:underline underline-offset-4 mt-0.5 break-all"
                    >
                      glintpharmaceuticals@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#9BC47D] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold">Business Hours</p>
                    <p className="text-white/85 mt-0.5">
                      Monday &ndash; Saturday, 9:00 AM &ndash; 6:30 PM IST
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/15">
                  <a
                    href={getWhatsAppUrl('Hello Glint Pharmaceuticals, I would like to connect regarding your products and distribution.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-[13.5px] font-semibold text-white hover:bg-[#1EBE5D] transition-colors"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    <span>Chat on WhatsApp (8688353005)</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="glass-surface rounded-2xl p-5 sm:p-6">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#EAF3E4] text-[#4E7D2A] inline-flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-[16px] font-bold text-[#0E3A23]">
                    Quality &amp; Pharmacovigilance
                  </h3>
                  <p className="mt-1.5 text-[13.5px] text-[#4A5D52] leading-relaxed">
                    Every distributed batch is accompanied by a Certificate of Analysis (CoA) and
                    handled in strict adherence to Good Distribution Practices (GDP).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
