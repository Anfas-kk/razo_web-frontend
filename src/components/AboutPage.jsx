import React, { useState, useRef } from 'react';
import { ArrowLeft, ShieldCheck, Gem, MapPin, Sparkles, ArrowRight, Plus } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { assetUrl } from '../utils/assetUrl';
import { useRevealOnScroll } from '../utils/scroll';

export default function AboutPage({ onBack, onOpenConsultation }) {
  const { brandInfo: BRAND_INFO } = useCatalog();
  const pageRef = useRef(null);
  const [openPillar, setOpenPillar] = useState(null);

  useRevealOnScroll(pageRef);

  const credentials = [
    {
      icon: ShieldCheck,
      label: 'GIA, IGI & BIS Hallmarked',
    },
    {
      icon: Gem,
      label: 'Certified Natural Diamonds',
    },
    {
      icon: MapPin,
      label: 'Flagship Atelier · Kozhikode, Kerala',
    },
  ];

  const pillars = [
    {
      eyebrow: '01 · Architecture',
      title: 'Minimal Weight, Maximum Brilliance',
      description:
        'Traditional settings often conceal a diamond behind heavy metal. Our master goldsmiths engineer feather-light prongs and delicate structural lines so every facet captures uninterrupted light.',
    },
    {
      eyebrow: '02 · Provenance',
      title: 'Ethically Sourced Natural Stones',
      description:
        'Every solitaire and melee stone is 100% natural, Kimberley Process compliant, and laser-inscribed with independent GIA or IGI grading alongside 18K/22K BIS hallmarked gold and Pt 950 platinum.',
    },
    {
      eyebrow: '03 · Stewardship',
      title: 'Lifelong Value & Atelier Care',
      description:
        'From complimentary ultrasonic spa cleaning and lifetime repair warranty to our 95% exchange and 90% cash-back assurance, each creation is backed long after it leaves our salon.',
    },
  ];

  return (
    <div
      ref={pageRef}
      id="razo-about-page"
      className="min-h-screen bg-[#0D0315] text-[#F6F1E8] pt-8 pb-24 px-4 sm:px-6 lg:px-12 selection:bg-[#E5C99B] selection:text-[#0D0315] relative overflow-hidden about-page-view"
    >
      {/* Subtle Ambient Velvet Lighting */}
      <div
        className="fixed inset-0 pointer-events-none opacity-45 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#2D0D3F] via-[#0D0315] to-[#08020D] z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Top Breadcrumb Navigation */}
        <div className="flex items-center justify-between mb-12 sm:mb-16 pb-4 border-b border-[#E5C99B]/15">
          <button
            type="button"
            onClick={onBack}
            className="group inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.2em] text-[#E5C99B]/80 hover:text-[#E5C99B] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Back</span>
          </button>

          <span className="text-[11px] font-sans uppercase tracking-[0.25em] text-[#F6F1E8]/50">
            RAZO Atelier / <span className="text-[#E5C99B]">About Us</span>
          </span>
        </div>

        {/* Hero Split Section (Asymmetric Narrative Left + Prominent Brand Lockup Right) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pb-16 sm:pb-24 border-b border-[#E5C99B]/15">
          {/* Left Column: Eyebrow, Display Headline, Narrative & 3 Trust Credentials */}
          <div className="lg:col-span-7 space-y-6 text-left reveal-fade-up">
            <div className="text-[11px] font-sans uppercase tracking-[0.28em] text-[#E5C99B] font-semibold">
              About RAZO Diamonds
            </div>

            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-[#F6F1E8] font-light tracking-wide leading-[1.08]">
              {BRAND_INFO?.tagline || 'More Than a Jewel, A Story'}
            </h1>

            <p className="text-sm sm:text-base text-[#F6F1E8]/75 font-sans leading-relaxed max-w-2xl">
              Founded in the historic jewellery trading city of Kozhikode,{' '}
              <strong className="text-[#E5C99B] font-medium">RAZO DIAMONDS</strong> is a fine
              natural-diamond atelier dedicated to our founding philosophy:{' '}
              <em className="text-[#F6F1E8]/90">
                {BRAND_INFO?.philosophy || 'Minimal Weight, Maximum Brilliance'}
              </em>
              . With bespoke design, precision stone setting, and hand-finishing guided under one
              roof, we craft jewellery meant to be lived in rather than locked away—uniting
              lightweight architectural settings, 100% conflict-free natural diamonds, and timeless
              heritage artistry.
            </p>

            {/* Stacked Credential Highlights */}
            <ul className="pt-3 space-y-3.5">
              {credentials.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label} className="flex items-center gap-3.5">
                    <span className="w-7 h-7 rounded-lg bg-[#1A0A26] border border-[#E5C99B]/30 flex items-center justify-center text-[#E5C99B] shrink-0">
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-[11px] sm:text-xs font-sans font-semibold uppercase tracking-[0.18em] text-[#F6F1E8]/90">
                      {item.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right Column: Centered Signature Brand Lockup */}
          <div className="lg:col-span-5 flex items-center justify-center reveal-fade-up">
            <div className="relative w-full max-w-md py-12 sm:py-16 px-8 rounded-3xl bg-gradient-to-b from-[#1A0A26]/80 to-[#110519]/90 border border-[#E5C99B]/20 flex flex-col items-center justify-center text-center shadow-[0_24px_70px_rgba(0,0,0,0.55)]">
              <div
                className="absolute inset-0 pointer-events-none rounded-3xl bg-[radial-gradient(circle_at_center,rgba(229,201,155,0.12)_0%,transparent_65%)]"
                aria-hidden="true"
              />
              <img
                src={assetUrl('/assets/razo_logo_transparent.webp')}
                alt="RAZO DIAMONDS"
                width={642}
                height={404}
                className="relative z-10 w-56 sm:w-72 h-auto object-contain drop-shadow-[0_6px_28px_rgba(229,201,155,0.22)]"
              />
              <div className="relative z-10 mt-6 pt-5 border-t border-[#E5C99B]/15 w-full max-w-[220px]">
                <p className="text-[10px] font-sans uppercase tracking-[0.3em] text-[#E5C99B]/80">
                  Haute Joaillerie Atelier
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Three-Column Craftsmanship & Assurance Pillars */}
        <section className="py-16 sm:py-20 border-b border-[#E5C99B]/15">
          <div className="max-w-2xl mb-10 sm:mb-12 reveal-fade-up">
            <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-sans uppercase tracking-[0.26em] text-[#E5C99B] font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>The RAZO Standard</span>
            </div>
            <h2 className="font-cinzel text-2xl sm:text-3xl text-[#F6F1E8] tracking-[0.05em]">
              Crafted for Light, Built for Generations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch reveal-stagger">
            {pillars.map((pillar) => {
              const isOpen = openPillar === pillar.title;
              return (
                <div
                  key={pillar.title}
                  className={`h-full min-h-[144px] flex flex-col rounded-2xl border transition-all duration-200 ${
                    isOpen
                      ? 'bg-[#211030] border-[#E5C99B]/40 shadow-[0_12px_36px_rgba(0,0,0,0.4)]'
                      : 'bg-[#160822]/90 border-[#E5C99B]/20 hover:bg-[#1D0B2B] hover:border-[#E5C99B]/40'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenPillar(isOpen ? null : pillar.title)}
                    aria-expanded={isOpen}
                    className={`w-full p-6 sm:p-7 text-left cursor-pointer space-y-2.5 ${
                      isOpen ? '' : 'flex-1 flex flex-col justify-center'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 w-full">
                      <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#E5C99B]/80">
                        {pillar.eyebrow}
                      </span>
                      <Plus
                        className={`w-4 h-4 text-[#E5C99B]/85 shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-45 text-[#E5C99B]' : ''
                        }`}
                        strokeWidth={1.75}
                      />
                    </div>
                    <h3 className="font-cinzel text-lg font-medium text-[#F6F1E8] leading-snug">
                      {pillar.title}
                    </h3>
                  </button>

                  {isOpen && (
                    <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-0">
                      <p className="text-xs sm:text-sm text-[#F6F1E8]/70 font-sans leading-relaxed pt-3.5 border-t border-[#E5C99B]/15">
                        {pillar.description}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Flagship Salon & Private Consultation Callout */}
        <section className="pt-16 sm:pt-20 reveal-fade-up">
          <div className="bg-gradient-to-r from-[#1A0A26] via-[#1D0B2B] to-[#14061F] border border-[#E5C99B]/25 rounded-3xl p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-xl">
            <div className="space-y-2.5 max-w-xl">
              <div className="text-[10px] font-sans uppercase tracking-[0.28em] text-[#E5C99B] font-semibold">
                Private Viewing Suite
              </div>
              <h2 className="font-cinzel text-xl sm:text-2xl text-[#F6F1E8] tracking-[0.04em]">
                Experience the Atelier in Person
              </h2>
              <p className="text-xs sm:text-sm text-[#F6F1E8]/70 font-sans leading-relaxed">
                {BRAND_INFO?.address?.line1 || '2nd Floor, PK Commercial Complex'},{' '}
                {BRAND_INFO?.address?.line2 || '61/855, Cherooty Rd, Mananchira'},{' '}
                {BRAND_INFO?.address?.city || 'Kozhikode'},{' '}
                {BRAND_INFO?.address?.state || 'Kerala'} —{' '}
                {BRAND_INFO?.address?.pincode || '673032'}, {BRAND_INFO.address.country}
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenConsultation}
              className="self-start lg:self-auto px-6 py-3.5 rounded-xl bg-[#E5C99B] hover:bg-[#F2DFBE] text-[#120719] text-xs font-bold uppercase tracking-[0.18em] transition-all inline-flex items-center gap-2.5 shadow-[0_10px_30px_rgba(229,201,155,0.2)] cursor-pointer shrink-0"
            >
              <span>Book Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
