import React, { useState, useRef } from 'react';
import { Send, MapPin, Mail, CheckCircle2, Sparkles, ShieldCheck } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { useRevealOnScroll } from '../utils/scroll';

export default function ContactSection() {
  const { brandInfo: BRAND_INFO } = useCatalog();
  const sectionRef = useRef(null);
  useRevealOnScroll(sectionRef);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      ref={sectionRef}
      id="razo-contact"
      className="relative py-24 sm:py-32 bg-[#120719] text-[#F6F1E8] border-b border-[#E5C99B]/15 scroll-mt-20 overflow-hidden contact-section"
    >
      {/* Subtle Ambient Velvet Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[560px] h-[260px] bg-[#E5C99B]/[0.035] blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 contact-container">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16 reveal-fade-up contact-header">
          <span className="text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.32em] text-[#E5C99B] block mb-2.5 font-semibold contact-eyebrow">
            Atelier Consultation
          </span>
          <h2 className="font-editorial text-3xl sm:text-5xl text-[#F6F1E8] font-light uppercase tracking-[0.08em] mb-3.5 contact-title">
            Contact & Private Viewing
          </h2>
          <p className="text-xs sm:text-sm text-[#F6F1E8]/70 font-sans leading-relaxed max-w-xl mx-auto contact-subtitle">
            Be the first to view unmounted rare gemstone arrivals, private viewing dates, and bespoke design archives.
          </p>
        </div>

        {/* Balanced 2-Column Luxury Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch reveal-fade-up contact-grid">

          {/* Left Column: Flagship Atelier Info Card */}
          <div className="lg:col-span-5 bg-gradient-to-b from-[#1D0B2B] to-[#14061F] border border-[#E5C99B]/25 rounded-3xl p-7 sm:p-9 shadow-xl flex flex-col justify-between gap-8 contact-info-col">
            <div className="space-y-6 contact-studio-card">
              <div className="space-y-2 pb-5 border-b border-[#E5C99B]/15">
                <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-[#E5C99B] font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Kozhikode Flagship</span>
                </div>
                <h3 className="font-cinzel text-xl sm:text-2xl font-medium text-[#F6F1E8] tracking-[0.04em] contact-studio-title">
                  RAZO Flagship Atelier
                </h3>
                <p className="font-editorial italic text-base sm:text-lg text-[#E5C99B]/90 leading-relaxed">
                  Private consultations and bespoke diamond viewings in complete discretion.
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-3.5 contact-address-item">
                  <div className="w-9 h-9 rounded-xl bg-[#120719] border border-[#E5C99B]/25 flex items-center justify-center text-[#E5C99B] shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4 contact-map-icon" />
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-[#E5C99B]/80 font-semibold">
                      Atelier Address
                    </div>
                    <p className="text-xs sm:text-sm text-[#F6F1E8]/80 leading-relaxed font-sans contact-address-text">
                      {BRAND_INFO.address.line1}, {BRAND_INFO.address.line2},<br />
                      {BRAND_INFO.address.city}, {BRAND_INFO.address.state} — {BRAND_INFO.address.pincode}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 contact-email-item">
                  <div className="w-9 h-9 rounded-xl bg-[#120719] border border-[#E5C99B]/25 flex items-center justify-center text-[#E5C99B] shrink-0 mt-0.5">
                    <Mail className="w-4 h-4 contact-mail-icon" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-[#E5C99B]/80 font-semibold">
                      Private Correspondence
                    </div>
                    <a
                      href={`mailto:${BRAND_INFO.email}`}
                      style={{ fontFamily: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif' }}
                      className="inline-block text-xs sm:text-sm  tracking-[0.06em] text-[#F6F1E8]/80 hover:text-[#E5C99B] transition-colors break-words contact-email-link"
                    >
                      {BRAND_INFO.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Assurance Strip */}
            <div className="pt-5 border-t border-[#E5C99B]/15 flex flex-wrap items-center gap-2">
              {(BRAND_INFO.certifications || ['GIA Certified', 'IGI Certified', '100% Conflict-Free']).slice(0, 3).map((cert) => (
                <span
                  key={cert}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#120719]/90 border border-[#E5C99B]/20 text-[10px] uppercase tracking-[0.14em] text-[#E5C99B]/90"
                >
                  <ShieldCheck className="w-3 h-3" />
                  <span>{cert}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Clean Inquiry Form */}
          <div className="lg:col-span-7 bg-[#1A0A26]/95 border border-[#E5C99B]/20 rounded-3xl p-7 sm:p-10 shadow-xl flex flex-col justify-center contact-form-card">
            {submitted ? (
              <div className="text-center py-12 space-y-4 contact-success-state">
                <div className="w-14 h-14 rounded-full bg-[#E5C99B] text-[#120719] flex items-center justify-center mx-auto shadow-md contact-success-icon-badge">
                  <CheckCircle2 className="w-7 h-7 contact-success-icon" />
                </div>
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#F6F1E8] contact-success-title">
                  Enquiry Received
                </h3>
                <p className="text-xs sm:text-sm text-[#F6F1E8]/70 max-w-md mx-auto leading-relaxed contact-success-text">
                  Thank you, <strong className="text-[#E5C99B] contact-client-name">{formData.name}</strong>. Our senior consultant will respond promptly to coordinate your appointment.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', message: '' });
                  }}
                  className="px-6 py-2.5 rounded-full border border-[#E5C99B]/40 text-xs text-[#E5C99B] uppercase tracking-wider hover:bg-[#E5C99B] hover:text-[#120719] transition-all cursor-pointer contact-reset-btn"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 contact-form">
                <div className="pb-2 border-b border-[#E5C99B]/15">
                  <h3 className="font-cinzel text-lg text-[#F6F1E8] tracking-[0.04em]">
                    Request a Private Viewing
                  </h3>
                  <p className="text-xs text-[#F6F1E8]/60 mt-0.5">
                    Share your desired creation or consultation preference with our atelier team.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 form-row-two-col">
                  <div className="form-group form-group-name">
                    <label className="text-[11px] font-semibold text-[#E5C99B] uppercase tracking-[0.18em] block mb-2 form-label">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rohith Nambiar"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#120719] border border-[#E5C99B]/25 text-sm text-[#F6F1E8] placeholder-[#F6F1E8]/35 focus:border-[#E5C99B] focus:outline-none transition-colors form-input"
                    />
                  </div>

                  <div className="form-group form-group-email">
                    <label className="text-[11px] font-semibold text-[#E5C99B] uppercase tracking-[0.18em] block mb-2 form-label">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="vip@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#120719] border border-[#E5C99B]/25 text-sm text-[#F6F1E8] placeholder-[#F6F1E8]/35 focus:border-[#E5C99B] focus:outline-none transition-colors form-input"
                    />
                  </div>
                </div>

                <div className="form-group form-group-message">
                  <label className="text-[11px] font-semibold text-[#E5C99B] uppercase tracking-[0.18em] block mb-2 form-label">
                    Message / Custom Request *
                  </label>
                  <textarea
                    rows="5"
                    required
                    placeholder="Describe the piece, carat weight, gemstone preference, or preferred consultation date..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#120719] border border-[#E5C99B]/25 text-sm text-[#F6F1E8] placeholder-[#F6F1E8]/35 focus:border-[#E5C99B] focus:outline-none resize-none transition-colors form-textarea"
                  />
                </div>

                <div className="pt-1 flex items-center justify-between gap-4 flex-wrap">
                  <span className="text-[11px] text-[#F6F1E8]/50">
                    Responses typically within 24 hours.
                  </span>
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#E5C99B] hover:bg-[#F2DFBE] text-[#120719] text-xs font-sans font-bold uppercase tracking-[0.2em] transition-all shadow-[0_8px_25px_rgba(229,201,155,0.2)] flex items-center justify-center gap-2 cursor-pointer form-submit-btn"
                  >
                    <Send className="w-3.5 h-3.5 form-submit-icon" />
                    <span className="form-submit-text">Send Enquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
