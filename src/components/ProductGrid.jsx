import { displayPrice } from '../utils/pricing';
import ProductChat from './ProductChat';
import React, { useState, useRef } from 'react';
import { Eye, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { useRevealOnScroll } from '../utils/scroll';

export default function ProductGrid({
  onSelectProduct,
  onOpenConsultation,
  onExploreAll
}) {
  const { products: PRODUCTS } = useCatalog();
  const [currency, setCurrency] = useState('INR'); // 'INR' | 'USD'
  const scrollContainerRef = useRef(null);
  const sectionRef = useRef(null);

  useRevealOnScroll(sectionRef);

  // Curated single-line carousel (up to 8 products)
  const topSellingProducts = PRODUCTS.slice(0, 8);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -360, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 360, behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="products"
      aria-label="Top Selling Collections"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden scroll-mt-20 collections-section"
    >
      <div className="flex flex-col gap-8">

        {/* Section Header: Changed to "TOP SELLING COLLECTIONS" */}
        <div
          id="razo-products-header"
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#E5C99B]/20 reveal-fade-up products-header"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E5C99B]" />
              <span
                id="razo-products-eyebrow"
                className="text-[11px] font-sans uppercase tracking-[0.28em] text-[#E5C99B] font-semibold products-eyebrow"
              >
                Signature Atelier Portfolio
              </span>
            </div>

            <h2
              id="razo-products-title"
              className="font-cinzel text-2xl sm:text-4xl lg:text-5xl text-[#F6F1E8] font-normal uppercase tracking-[0.06em] products-title"
            >
              Top Selling Collections
            </h2>

            <p
              id="razo-products-subtitle"
              className="font-editorial italic text-sm sm:text-base lg:text-lg text-[#E5C99B]/90 max-w-2xl mt-2 leading-relaxed products-subtitle"
            >
              Our most coveted fine jewellery creations, crafted in Kozhikode from ethically certified natural diamonds and hallmarked solid gold.
            </p>
          </div>

          {/* Controls: Currency Toggle & Scroll Arrows */}
          <div className="flex items-center gap-3 self-start md:self-auto">
            {/* Currency Toggle */}
            <div className="flex items-center gap-1.5 p-1 rounded-full bg-[#1A0A26] border border-[#E5C99B]/30">
              <button
                onClick={() => setCurrency('INR')}
                className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${currency === 'INR' ? 'bg-[#E5C99B] text-[#120719]' : 'text-[#F6F1E8]/70 hover:text-[#F6F1E8]'
                  }`}
              >
                INR (₹)
              </button>
              <button
                onClick={() => setCurrency('USD')}
                className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${currency === 'USD' ? 'bg-[#E5C99B] text-[#120719]' : 'text-[#F6F1E8]/70 hover:text-[#F6F1E8]'
                  }`}
              >
                USD ($)
              </button>
            </div>

            {/* Carousel Navigation Arrows */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={scrollLeft}
                aria-label="Previous products"
                className="w-9 h-9 rounded-full border border-[#E5C99B]/30 hover:border-[#E5C99B] bg-[#160623] hover:bg-[#E5C99B]/10 flex items-center justify-center text-[#E5C99B] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={scrollRight}
                aria-label="Next products"
                className="w-9 h-9 rounded-full border border-[#E5C99B]/30 hover:border-[#E5C99B] bg-[#160623] hover:bg-[#E5C99B]/10 flex items-center justify-center text-[#E5C99B] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Single-Line Horizontal Scrolling Carousel: Exactly 4.5 cards visible on desktop, no scrollbar */}
        <div
          ref={scrollContainerRef}
          id="razo-products-track"
          className="flex gap-4 sm:gap-5 overflow-x-auto overscroll-x-contain scroll-smooth pb-6 pt-2 items-stretch select-none reveal-fade-up [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] no-scrollbar"
          style={{ scrollSnapType: 'x proximity' }}
        >
          {topSellingProducts.map((product) => (
            <div
              key={product.id}
              id={`razo-product-item-${product.id}`}
              onClick={() => onSelectProduct?.(product)}
              style={{ scrollSnapAlign: 'start' }}
              className="shrink-0 w-[78%] sm:w-[44%] lg:w-[calc((100%-3*1.25rem)/4)] group relative bg-[#14061F]/90 rounded-xl sm:rounded-2xl border border-[#E5C99B]/20 hover:border-[#E5C99B]/70 transition-all duration-500 overflow-hidden flex flex-col justify-between cursor-pointer shadow-[0_8px_30px_rgba(0,0,0,0.5)] hover:-translate-y-1.5 hover:shadow-[0_12px_35px_rgba(229,201,155,0.15)] collection-item"
            >
              {/* Product Visual Container on Velvet */}
              <div className="relative aspect-square w-full overflow-hidden bg-[#0D0315] collection-media">
                <img
                  src={product.image}
                  alt={product.name}
                  width={1200}
                  height={1200}
                  className="w-full h-full object-cover object-center scale-[0.92] group-hover:scale-100 transition-transform duration-700"
                  loading="lazy"
                  decoding="async"
                />

                {/* Velvet atmosphere gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#14061F] via-transparent to-transparent opacity-80" />
                <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#14061F]/50 to-transparent pointer-events-none" />

                {/* Badge */}
                {product.tag && (
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="text-[9px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#0D0315]/85 border border-[#E5C99B]/30 text-[#E5C99B] font-medium backdrop-blur-md">
                      {product.tag}
                    </span>
                  </div>
                )}

                {/* Quick Inspect Hover Pill */}
                <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                  <div className="w-full py-2 rounded-lg bg-[#0D0315]/90 backdrop-blur-md border border-[#E5C99B]/60 flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest text-[#E5C99B] font-semibold shadow-lg">
                    <Eye className="w-3 h-3" />
                    <span>Inspect Details</span>
                  </div>
                </div>
              </div>

              {/* Product Info Block */}
              <div className="p-4 flex-1 flex flex-col justify-between bg-[#14061F]">
                <div>
                  <div className="flex items-center justify-between text-[10px] text-[#E5C99B]/80 mb-1 font-mono uppercase tracking-wider">
                    <span>{product.sku}</span>
                    <span>{product.specs?.metal?.split(' ')[0]}</span>
                  </div>

                  <h3 className="font-cinzel text-xs sm:text-sm font-bold text-[#F6F1E8] group-hover:text-[#E5C99B] transition-colors line-clamp-1 mb-1 collection-title">
                    {product.name}
                  </h3>

                  <p className="text-[11px] text-[#F6F1E8]/60 font-sans line-clamp-1 mb-2 leading-relaxed collection-description">
                    {product.subtitle || product.description}
                  </p>
                </div>

                {/* Price & View Cue */}
                <div className="pt-3 border-t border-[#E5C99B]/15 flex flex-wrap gap-1 items-center justify-between">
                  <div>
                    <span className="font-cinzel font-bold text-xs sm:text-sm text-[#E5C99B]">
                      {displayPrice(currency === 'USD' ? product.usdPrice : product.price, currency) || 'Price on request'}
                    </span>
                  </div>

                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#F6F1E8]/55 group-hover:text-[#E5C99B] transition-colors font-medium">
                    View →
                  </span>
                  <ProductChat product={product} price={displayPrice(currency === 'USD' ? product.usdPrice : product.price, currency)} />
                </div>
              </div>

            </div>
          ))}

        </div>

        {/* Explore All CTA Outside Carousel Track */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#E5C99B]/15 reveal-fade-up">
          <p className="font-editorial italic text-sm sm:text-base text-[#E5C99B]/90">
            Showing {topSellingProducts.length} signature highlights from the RAZO Atelier
          </p>

          <button
            type="button"
            id="razo-view-all-products-card"
            onClick={() => onExploreAll ? onExploreAll() : onSelectProduct?.(topSellingProducts[0])}
            className="group inline-flex items-center gap-3 px-7 py-3 rounded-full bg-[#1A0A26] hover:bg-[#E5C99B] border border-[#E5C99B]/45 hover:border-[#E5C99B] text-[#E5C99B] hover:text-[#120719] text-xs font-cinzel font-bold uppercase tracking-[0.2em] transition-all duration-300 shadow-[0_8px_25px_rgba(0,0,0,0.45)] hover:shadow-[0_10px_30px_rgba(229,201,155,0.22)] cursor-pointer"
          >
            <span>Explore All</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>

      </div>
    </section>
  );
}
