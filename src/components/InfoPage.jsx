import React from 'react';
import { ArrowLeft } from 'lucide-react';

export default function InfoPage({ title, onBack }) {
  return (
    <div
      id="razo-info-page"
      className="min-h-[70vh] bg-[#0D0315] text-[#F6F1E8] pt-8 pb-28 px-4 sm:px-6 lg:px-12 selection:bg-[#E5C99B] selection:text-[#0D0315] info-page-view"
    >
      {/* Background Subtle Ambient Lighting */}
      <div
        className="fixed inset-0 pointer-events-none opacity-40 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#2D0D3F] via-[#0D0315] to-[#08020D] z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Top Breadcrumb Navigation */}
        <div className="flex items-center justify-between mb-16 pb-4 border-b border-[#E5C99B]/15">
          <button
            type="button"
            onClick={onBack}
            className="group inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.2em] text-[#E5C99B]/80 hover:text-[#E5C99B] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Back</span>
          </button>

          <span className="text-[11px] font-sans uppercase tracking-[0.25em] text-[#F6F1E8]/50">
            RAZO Atelier / <span className="text-[#E5C99B]">{title}</span>
          </span>
        </div>

        {/* Page Title */}
        <div className="py-12 sm:py-20 text-center">
          <h1 className="font-cinzel text-3xl sm:text-5xl font-semibold text-[#F6F1E8] tracking-[0.08em] uppercase">
            {title}
          </h1>
        </div>
      </div>
    </div>
  );
}
