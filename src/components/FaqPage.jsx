import React, { useState, useMemo, useRef } from 'react';
import { ArrowLeft, Plus, ArrowRight, Mail } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { useRevealOnScroll } from '../utils/scroll';

export default function FaqPage({ onBack, onOpenConsultation }) {
  const { brandInfo: BRAND_INFO } = useCatalog();
  const pageRef = useRef(null);
  const [openId, setOpenId] = useState(null);

  useRevealOnScroll(pageRef);

  const addressLine = [
    BRAND_INFO?.address?.line1 || '2nd Floor, PK Commercial Complex',
    BRAND_INFO?.address?.line2 || '61/855, Cherooty Rd, Mananchira',
    BRAND_INFO?.address?.city || 'Kozhikode',
    `${BRAND_INFO?.address?.state || 'Kerala'} — ${BRAND_INFO?.address?.pincode || '673032'}`,
    BRAND_INFO?.address?.country,
  ].filter(Boolean).join(', ');

  const contactEmail = BRAND_INFO?.email || 'razodiamondsllp@gmail.com';

  const faqs = useMemo(
    () => [
      {
        id: 'natural-certified',
        question: 'Are all RAZO diamonds natural and independently certified?',
        answer:
          'Yes. Every RAZO DIAMONDS creation uses 100% natural, conflict-free Kimberley Process compliant diamonds. Our stones are independently certified by GIA or IGI with laser-inscribed girdles and paired with BIS Hallmarked 18K/22K gold or Pt 950 certified platinum.',
      },
      {
        id: 'minimal-weight',
        question: 'What does "Minimal Weight, Maximum Brilliance" mean?',
        answer:
          'Traditional fine jewellery often surrounds gemstones in heavy metal mounts that block light. Our Kozhikode atelier engineers lightweight architectural prongs and fine structural profiles so each diamond sits cleanly in the light while remaining comfortable for everyday wear.',
      },
      {
        id: 'exchange-cashback',
        question: 'How do your 95% Exchange and 90% Cash-Back policies work?',
        answer:
          'Every certified RAZO creation is backed by transparent lifetime valuation—offering 95% value on lifetime upgrades and exchanges, and 90% guaranteed value on cash-back returns for certified natural diamonds.',
      },
      {
        id: 'lifetime-warranty',
        question: 'Does RAZO include a lifetime repair warranty and cleaning service?',
        answer:
          'Yes. Your jewellery is covered by our lifetime repair warranty, which includes complimentary ultrasonic spa cleaning and routine prong inspections to preserve brilliance and setting security over generations.',
      },
      {
        id: 'insured-shipping',
        question: 'Is shipping insured and are there additional delivery charges?',
        answer:
          'All orders ship fully insured with complimentary shipping at zero additional cost, ensuring secure transit from our atelier to your hands.',
      },
      {
        id: 'bespoke-custom',
        question: 'Can I commission a bespoke ring, bridal suite, or custom gemstone piece?',
        answer:
          'Yes. Our Bespoke Atelier works closely with clients to craft custom solitaires, uncut emerald creations, traditional Kerala Mookuthi, and bridal suites tailored to your preferred carat, cut, metal purity, and budget.',
      },
      {
        id: 'private-viewing',
        question: 'How do I book a private consultation or visit the flagship atelier?',
        answer: `You can schedule a private appointment online via the Book Consultation form or visit our flagship salon at ${addressLine}.`,
      },
      {
        id: 'contact-concierge',
        question: 'How can I reach the RAZO concierge team for inquiries?',
        answer: `For unmounted gemstone requests, order guidance, or bespoke consultations, reach us through the Contact section or email ${contactEmail}.`,
      },
    ],
    [addressLine, contactEmail]
  );

  return (
    <div
      ref={pageRef}
      id="razo-faq-page"
      className="min-h-screen bg-[#0D0315] text-[#F6F1E8] pt-8 pb-24 px-4 sm:px-6 lg:px-12 selection:bg-[#E5C99B] selection:text-[#0D0315] relative overflow-hidden faq-page-view"
    >
      {/* Subtle Ambient Velvet Lighting */}
      <div
        className="fixed inset-0 pointer-events-none opacity-40 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#2A0C3C] via-[#0D0315] to-[#08020D] z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Top Breadcrumb Navigation */}
        <div className="flex items-center justify-between mb-12 sm:mb-14 pb-4 border-b border-[#E5C99B]/15">
          <button
            type="button"
            onClick={onBack}
            className="group inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.2em] text-[#E5C99B]/80 hover:text-[#E5C99B] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Back</span>
          </button>

          <span className="text-[11px] font-sans uppercase tracking-[0.25em] text-[#F6F1E8]/50">
            RAZO Atelier / <span className="text-[#E5C99B]">FAQ</span>
          </span>
        </div>

        {/* Clean Minimalist Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-2.5 reveal-fade-up">
          <span className="block text-[10px] sm:text-xs font-sans uppercase tracking-[0.28em] text-[#E5C99B]/90 font-semibold">
            Client Concierge
          </span>
          <h1 className="font-cinzel text-3xl sm:text-5xl font-normal text-[#F6F1E8] uppercase tracking-[0.06em]">
            Frequently Asked Questions
          </h1>
        </div>

        {/* Minimalist Stacked FAQ Cards */}
        <div className="space-y-3 reveal-fade-up">
          {faqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-xl border transition-all duration-200 ${
                  isOpen
                    ? 'bg-[#211030] border-[#E5C99B]/30 shadow-[0_10px_30px_rgba(0,0,0,0.35)]'
                    : 'bg-[#190B24] border-[#E5C99B]/10 hover:bg-[#200F2E] hover:border-[#E5C99B]/22'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-7 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-sans text-sm sm:text-[15px] font-normal text-[#F6F1E8]/95 tracking-[0.01em]">
                    {item.question}
                  </span>
                  <Plus
                    className={`w-4 h-4 text-[#E5C99B]/85 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-45 text-[#E5C99B]' : ''
                    }`}
                    strokeWidth={1.75}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-7 pb-5 pt-0">
                    <p className="text-xs sm:text-sm text-[#F6F1E8]/70 font-sans leading-relaxed pt-3 border-t border-[#E5C99B]/10">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Minimal Concierge Callout */}
        <section className="mt-12 rounded-2xl bg-[#190B24] border border-[#E5C99B]/15 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 reveal-fade-up">
          <div className="space-y-1.5">
            <h2 className="font-cinzel text-lg sm:text-xl text-[#F6F1E8]">
              Need Personal Assistance?
            </h2>
            <p className="text-xs sm:text-sm text-[#F6F1E8]/65 font-sans">
              Book a private consultation or write to{' '}
              <a
                href={`mailto:${contactEmail}`}
                className="text-[#E5C99B] hover:underline inline-flex items-center gap-1"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{contactEmail}</span>
              </a>
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenConsultation}
            className="self-start sm:self-auto px-5 py-3 rounded-xl bg-[#E5C99B] hover:bg-[#F2DFBE] text-[#120719] text-xs font-bold uppercase tracking-[0.16em] transition-all inline-flex items-center gap-2 cursor-pointer shrink-0"
          >
            <span>Book Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      </div>
    </div>
  );
}
