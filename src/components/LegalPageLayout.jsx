import React, { useRef } from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { useRevealOnScroll } from '../utils/scroll';

export function LegalSection({ number, title, children }) {
  return (
    <section className="rounded-2xl bg-[#160822]/85 border border-[#E5C99B]/15 p-6 sm:p-8 space-y-4">
      <h2 className="font-cinzel text-lg sm:text-xl font-medium text-[#E5C99B] tracking-[0.04em]">
        {number}. {title}
      </h2>
      <div className="space-y-3.5 text-xs sm:text-sm text-[#F6F1E8]/80 font-sans leading-relaxed">
        {children}
      </div>
    </section>
  );
}

export function LegalBulletList({ items }) {
  return (
    <ul className="space-y-2 pl-4">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E5C99B]/75 mt-2 shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function LegalPageLayout({
  id,
  crumbLabel,
  title,
  effectiveDate = 'December 12, 2026',
  lastUpdated = 'December 12, 2026',
  jurisdiction = 'India',
  onBack,
  children,
}) {
  const pageRef = useRef(null);
  useRevealOnScroll(pageRef);

  return (
    <div
      ref={pageRef}
      id={id}
      className="min-h-screen bg-[#0D0315] text-[#F6F1E8] pt-8 pb-24 px-4 sm:px-6 lg:px-12 selection:bg-[#E5C99B] selection:text-[#0D0315] relative overflow-hidden"
    >
      {/* Subtle Ambient Velvet Lighting */}
      <div
        className="fixed inset-0 pointer-events-none opacity-40 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#2D0D3F] via-[#0D0315] to-[#08020D] z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Top Breadcrumb Navigation */}
        <div className="flex items-center justify-between mb-10 sm:mb-12 pb-4 border-b border-[#E5C99B]/15">
          <button
            type="button"
            onClick={onBack}
            className="group inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.2em] text-[#E5C99B]/80 hover:text-[#E5C99B] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Back</span>
          </button>

          <span className="text-[11px] font-sans uppercase tracking-[0.25em] text-[#F6F1E8]/50">
            RAZO Atelier / <span className="text-[#E5C99B]">{crumbLabel}</span>
          </span>
        </div>

        {/* Header */}
        <header className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-4 reveal-fade-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#160822] border border-[#E5C99B]/25 text-[10px] sm:text-xs font-sans uppercase tracking-[0.24em] text-[#E5C99B] font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>RAZO DIAMONDS</span>
          </div>

          <h1 className="font-cinzel text-3xl sm:text-5xl font-normal text-[#F6F1E8] uppercase tracking-[0.06em]">
            {title}
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 text-[11px] sm:text-xs text-[#F6F1E8]/65 font-sans">
            <span>
              <strong className="text-[#E5C99B] font-medium">Effective Date:</strong> {effectiveDate}
            </span>
            <span>
              <strong className="text-[#E5C99B] font-medium">Last Updated:</strong> {lastUpdated}
            </span>
            <span>
              <strong className="text-[#E5C99B] font-medium">Applicable Jurisdiction:</strong> {jurisdiction}
            </span>
          </div>
        </header>

        {/* Sections */}
        <div className="space-y-6 reveal-fade-up">
          {children}

          {/* Footer Signature */}
          <div className="pt-4 text-center space-y-1">
            <div className="font-cinzel text-sm font-semibold tracking-[0.2em] text-[#E5C99B]">
              RAZO DIAMONDS
            </div>
            <p className="font-editorial italic text-base text-[#F6F1E8]/75">
              More Than a Jewel, A Story.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
