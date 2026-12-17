import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import { assetUrl } from '../utils/assetUrl';
import { smoothScrollToY } from '../utils/scroll';

const profiles = [
  ['Instagram', 'instagram.com', import.meta.env.VITE_INSTAGRAM_URL],
  ['LinkedIn', 'linkedin.com', import.meta.env.VITE_LINKEDIN_URL],
  ['Facebook', 'facebook.com', import.meta.env.VITE_FACEBOOK_URL],
].filter(([, domain, href]) => {
  if (!href || !URL.canParse(href)) return false;
  const url = new URL(href);
  return url.protocol === 'https:' && url.hostname.replace(/^www\./, '') === domain && url.pathname.length > 1;
});

export default function Footer({
  onOpenConsultation,
  onNavigateToSection,
  onSelectCategory,
  onOpenInfoPage,
  onOpenAdmin,
  currentView
}) {
  const { brandInfo: BRAND_INFO } = useCatalog();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    let rafId = null;

    const checkScrollPosition = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        const homeSections = document.getElementById('razo-home-sections');
        const catSection = document.getElementById('razo-collections');
        let nextVisible = false;

        if (homeSections && !homeSections.classList.contains('hidden') && catSection) {
          const rect = catSection.getBoundingClientRect();
          // Hidden in Hero section; appears once Category section enters view and below
          nextVisible = rect.top <= window.innerHeight * 0.75;
        } else {
          nextVisible = window.scrollY > 300;
        }

        setShowScrollTop((prev) => (prev !== nextVisible ? nextVisible : prev));
      });
    };

    checkScrollPosition();
    window.addEventListener('scroll', checkScrollPosition, { passive: true });
    window.addEventListener('resize', checkScrollPosition, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', checkScrollPosition);
      window.removeEventListener('resize', checkScrollPosition);
    };
  }, [currentView]);

  const scrollToTop = () => {
    smoothScrollToY(0, { duration: 1.4, ease: 'power2.inOut' });
  };

  const handleSectionLink = (e, sectionId) => {
    e.preventDefault();
    onNavigateToSection?.(sectionId);
  };

  const handleCategoryLink = (e, categoryId) => {
    e.preventDefault();
    onSelectCategory?.(categoryId);
  };

  const handleInfoPageLink = (e, pageId) => {
    e.preventDefault();
    onOpenInfoPage?.(pageId);
  };

  return (
    <>
    <footer id="razo-footer" className="relative bg-[#0B0310] text-[#F6F1E8] border-t border-[#E5C99B]/15 pt-24 pb-14 overflow-hidden site-footer">
      
      {/* Background Subtle Sparkle Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-28 bg-[#E5C99B]/[0.03] blur-3xl pointer-events-none footer-ambient-glow" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10 footer-container">
        
        {/* Main Footer Columns (Brand, Explore, About, Social) */}
        <div className={`grid ${profiles.length ? 'grid-cols-3' : 'grid-cols-2'} min-[1026px]:grid-cols-12 gap-x-4 sm:gap-x-8 gap-y-10 min-[1026px]:gap-12 pb-16 border-b border-[#E5C99B]/15 footer-main-grid`}>
          
          {/* Brand Column (Top full-width <=1025px, Left 6 Cols >=1026px) */}
          <div className={"space-y-4 footer-brand-col " + (profiles.length ? "col-span-3 min-[1026px]:col-span-6" : "col-span-2 min-[1026px]:col-span-8")}>
            <div className="flex items-center gap-3 footer-brand-header">
              <img 
                src={assetUrl('/assets/razo_logo_transparent.webp')} 
                alt="RAZO DIAMONDS" 
                width={642}
                height={404}
                loading="lazy"
                decoding="async"
                className="h-9 sm:h-11 w-auto object-contain footer-brand-logo drop-shadow-[0_2px_10px_rgba(229,201,155,0.15)]"
              />
            </div>

            <p className="font-editorial italic text-base sm:text-lg text-[#F6F1E8]/85 footer-brand-quote">
              "{BRAND_INFO.tagline}"
            </p>

            <p className="text-xs text-[#F6F1E8]/60 font-sans leading-relaxed max-w-lg min-[1026px]:max-w-sm footer-brand-desc">
              International diamond jewellery atelier dedicated to minimal weight architecture, 100% conflict-free natural diamonds, and rare gemstone heirlooms.
            </p>

            <div className="text-[11px] text-[#E5C99B]/70 pt-2 font-mono footer-brand-atelier">
              Atelier: {['line1', 'line2', 'city', 'state', 'pincode', 'country'].map(key => BRAND_INFO.address[key]).filter(Boolean).join(', ')}
            </div>
          </div>

          {/* Explore Column (2 Cols on Desktop) */}
          <div className="col-span-1 min-[1026px]:col-span-2 space-y-3 footer-explore-col">
            <h4 className="font-sans text-[11px] font-semibold uppercase tracking-[0.25em] text-[#E5C99B] footer-col-heading">
              Explore
            </h4>
            <ul className="space-y-2 text-xs text-[#F6F1E8]/70 font-sans footer-links-list">
              <li className="footer-link-item"><a href="#razo-collections" onClick={(e) => handleSectionLink(e, 'razo-collections')} className="hover:text-[#E5C99B] transition-colors footer-link-anchor">Collections</a></li>
              <li className="footer-link-item"><a href="#rings" onClick={(e) => handleCategoryLink(e, 'rings')} className="hover:text-[#E5C99B] transition-colors footer-link-anchor">Rings</a></li>
              <li className="footer-link-item"><a href="#earrings" onClick={(e) => handleCategoryLink(e, 'earrings')} className="hover:text-[#E5C99B] transition-colors footer-link-anchor">Earrings</a></li>
              <li className="footer-link-item"><a href="#necklaces" onClick={(e) => handleCategoryLink(e, 'necklaces')} className="hover:text-[#E5C99B] transition-colors footer-link-anchor">Necklaces</a></li>
              <li className="footer-link-item"><a href="#bracelets" onClick={(e) => handleCategoryLink(e, 'bracelets')} className="hover:text-[#E5C99B] transition-colors footer-link-anchor">Bracelets</a></li>
            </ul>
          </div>

          {/* About Column (2 Cols on Desktop) */}
          <div className="col-span-1 min-[1026px]:col-span-2 space-y-3 footer-about-col">
            <h4 className="font-sans text-[11px] font-semibold uppercase tracking-[0.25em] text-[#E5C99B] footer-col-heading">
              About
            </h4>
            <ul className="space-y-2 text-xs text-[#F6F1E8]/70 font-sans footer-links-list">
              <li className="footer-link-item"><a href="#faq" onClick={(e) => handleInfoPageLink(e, 'faq')} className="hover:text-[#E5C99B] transition-colors footer-link-anchor">FAQ</a></li>
              <li className="footer-link-item"><a href="#about-us" onClick={(e) => handleInfoPageLink(e, 'about')} className="hover:text-[#E5C99B] transition-colors footer-link-anchor">About Us</a></li>
              <li className="footer-link-item"><a href="#razo-contact" onClick={(e) => handleSectionLink(e, 'razo-contact')} className="hover:text-[#E5C99B] transition-colors footer-link-anchor">Contact Us</a></li>
              <li className="footer-link-item"><button onClick={onOpenConsultation} className="hover:text-[#E5C99B] transition-colors text-left footer-consultation-btn cursor-pointer">Book Consultation</button></li>
            </ul>
          </div>

          {profiles.length > 0 && (
            <div className="col-span-1 min-[1026px]:col-span-2 space-y-4 footer-social-col">
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#E5C99B]">Social</h4>
              <ul className="space-y-2 text-xs text-[#F6F1E8]/70">
                {profiles.map(([label, , href]) => (
                  <li key={label}><a href={href} target="_blank" rel="noreferrer" className="hover:text-[#E5C99B]">{label}</a></li>
                ))}
              </ul>
            </div>
          )}

        </div>

        {/* Bottom Tier: Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#F6F1E8]/50 gap-4 footer-bottom-bar">
          <p className="footer-copyright-text">
            © {new Date().getFullYear()} RAZO DIAMONDS LLP. All Rights Reserved.
          </p>

          <div className="flex items-center gap-6 footer-legal-links">
            <a href="#privacy-policy" onClick={(e) => handleInfoPageLink(e, 'privacy')} className="hover:text-[#E5C99B] transition-colors cursor-pointer footer-legal-link">Privacy Policy</a>
            <a href="#terms-of-service" onClick={(e) => handleInfoPageLink(e, 'terms')} className="hover:text-[#E5C99B] transition-colors cursor-pointer footer-legal-link">Terms of Service</a>
            {onOpenAdmin && (
              <button
                type="button"
                onClick={onOpenAdmin}
                className="hover:text-[#E5C99B] transition-colors cursor-pointer footer-legal-link"
              >
                Admin Portal
              </button>
            )}
          </div>
        </div>

      </div>
    </footer>

    {/* Floating Scroll-to-Top Button (Bottom Right, hidden in Hero section) */}
    {showScrollTop && (
      <button
        onClick={scrollToTop}
        aria-label="Return to Top"
        title="Return to Top"
        className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-[#1A0A26]/90 backdrop-blur-md border border-[#E5C99B]/40 flex items-center justify-center text-[#E5C99B] hover:border-[#E5C99B] hover:bg-[#E5C99B] hover:text-[#120719] shadow-[0_8px_30px_rgba(0,0,0,0.6)] transition-all duration-300 cursor-pointer footer-scroll-top-btn"
      >
        <ArrowUp className="w-4 h-4 footer-scroll-top-icon" />
      </button>
    )}
    </>
  );
}
