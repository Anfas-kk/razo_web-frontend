import React, { useState, useEffect } from 'react';
import { Menu, X, Search } from 'lucide-react';
import { assetUrl } from '../utils/assetUrl';
import { smoothScrollToY, useScrollLock } from '../utils/scroll';
import LiveBullionDesk from './LiveBullionDesk';

export default function Header({
  onOpenSearch,
  onOpenConsultation,
  onNavigateHome,
  onNavigateToSection,
  onSelectCategory,
  currentView = 'home'
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useScrollLock(mobileMenuOpen);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Close mobile drawer when switching views or resizing to desktop
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentView]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: "Home", sectionId: "razo-hero" },
    { label: "Products", categoryId: "all" },
    { label: "Bespoke Atelier", sectionId: "razo-craftsmanship" },
    { label: "Our Story", sectionId: "razo-our-story" },
    { label: "Our Promise", sectionId: "promise" },
    { label: "Contact", sectionId: "razo-contact" }
  ];

  const isHomeView = currentView === 'home';

  const desktopCenterLinks = [
    {
      id: 'home',
      label: 'Home',
      href: '#razo-hero',
      isActive: false,
      onClick: () => {
        onNavigateHome?.();
        smoothScrollToY(0);
      },
    },
    {
      id: 'products',
      label: 'Products',
      href: '#category-all',
      isActive: currentView === 'category' || currentView === 'product',
      onClick: () => onSelectCategory?.('all'),
    },
    {
      id: 'contact',
      label: 'Contact',
      href: '#razo-contact',
      isActive: false,
      onClick: () => onNavigateToSection?.('razo-contact'),
    },
  ];

  const handleMobileNavClick = (e, item) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    requestAnimationFrame(() => {
      if (item.categoryId && onSelectCategory) {
        onSelectCategory(item.categoryId);
      } else if (item.sectionId === 'razo-hero') {
        onNavigateHome?.();
        smoothScrollToY(0);
      } else if (item.sectionId && onNavigateToSection) {
        onNavigateToSection(item.sectionId);
      }
    });
  };

  return (
    <>
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/55 backdrop-blur-[2px] lg:hidden"
          aria-hidden="true"
        />
      )}

      <header
        id="razo-header"
        className={`${
          isHomeView
            ? mobileMenuOpen
              ? 'fixed top-0 left-0 right-0 bg-[#120719]/95 backdrop-blur-md border-b border-[#E5C99B]/20'
              : 'fixed top-0 left-0 right-0 bg-transparent border-b border-transparent'
            : 'sticky top-0 backdrop-blur-md bg-[#120719]/90 border-b border-[#E5C99B]/20'
        } z-50 w-full transition-colors duration-300 site-header`}
      >
      {isHomeView && <LiveBullionDesk />}

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 site-header-inner">
        <div
          className={`flex items-center justify-between site-header-row ${
            isHomeView
              ? 'h-16 sm:h-20'
              : 'h-12 sm:h-14 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-6'
          }`}
        >

          {/* Left: Mobile Menu Trigger & Logo */}
          <div className="flex items-center gap-3 sm:gap-4 site-header-left lg:justify-self-start">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-[#F6F1E8]/90 hover:text-[#E5C99B] p-1.5 -ml-1.5 transition-colors mobile-menu-toggle cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" strokeWidth={1.5} /> : <Menu className="w-6 h-6" strokeWidth={1.5} />}
            </button>

            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                if (onNavigateHome) {
                  onNavigateHome();
                }
                smoothScrollToY(0);
                if (window.location.hash) {
                  window.history.replaceState(window.history.state, '', window.location.pathname);
                }
              }}
              className="flex items-center group site-logo cursor-pointer py-1"
              aria-label="RAZO DIAMONDS Home"
            >
              <img
                src={assetUrl('/assets/razo_logo_transparent.webp')}
                alt="RAZO DIAMONDS"
                width={642}
                height={404}
                fetchpriority="high"
                decoding="async"
                className={`${
                  isHomeView ? 'h-9 sm:h-12' : 'h-7 sm:h-9'
                } w-auto object-contain transition-transform duration-300 group-hover:scale-105 site-logo-image drop-shadow-[0_2px_12px_rgba(229,201,155,0.2)]`}
              />
            </a>
          </div>

          {/* Center: Desktop Navigation Links (Inner / Non-Home Pages Only) */}
          {!isHomeView && (
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center justify-center gap-7 xl:gap-9 site-desktop-nav"
            >
              {desktopCenterLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    item.onClick();
                  }}
                  className={`relative text-[11px] font-sans font-medium uppercase tracking-[0.2em] transition-colors py-1 whitespace-nowrap hover-gold-line ${
                    item.isActive
                      ? 'text-[#E5C99B]'
                      : 'text-[#F6F1E8]/85 hover:text-[#E5C99B]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          )}

          {/* Right: Actions (Search) */}
          <div className="flex items-center gap-3 sm:gap-4 site-header-actions lg:justify-self-end">
            <span className="lg:hidden w-[1px] h-6 bg-[#E5C99B]/25" aria-hidden="true" />
            <button
              onClick={onOpenSearch}
              className={
                isHomeView
                  ? 'p-2 text-[#F6F1E8]/85 hover:text-[#E5C99B] transition-colors site-search-btn cursor-pointer'
                  : 'inline-flex items-center gap-2 p-1.5 lg:px-3.5 lg:py-1.5 rounded-full lg:bg-[#1A0A26] lg:border lg:border-[#E5C99B]/35 text-[#F6F1E8]/85 lg:text-[#E5C99B] hover:text-[#E5C99B] lg:hover:bg-[#E5C99B] lg:hover:text-[#120719] transition-all site-search-btn cursor-pointer'
              }
              title="Search Creations"
              aria-label="Search Creations"
            >
              <Search className="w-5 h-5 sm:w-4 sm:h-4" strokeWidth={1.5} />
              {!isHomeView && (
                <span className="hidden lg:inline text-[11px] font-sans font-semibold uppercase tracking-[0.18em]">
                  Search
                </span>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div
          id="razo-mobile-menu"
          className="lg:hidden bg-[#1A0A26]/98 backdrop-blur-xl border-b border-[#E5C99B]/25 px-6 py-6 space-y-4 max-h-[calc(100dvh-6.5rem)] overflow-y-auto overscroll-contain animate-fade-in site-mobile-menu mobile-drawer"
        >
          <div className="flex flex-col gap-3 mobile-nav-list">
            {navLinks.map((item, idx) => (
              <a
                key={idx}
                href={item.sectionId ? `#${item.sectionId}` : `#category-${item.categoryId}`}
                onClick={(e) => handleMobileNavClick(e, item)}
                className="text-sm font-sans uppercase tracking-[0.2em] text-[#F6F1E8] hover:text-[#E5C99B] py-2 border-b border-[#E5C99B]/10 mobile-nav-link"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="pt-2 mobile-cta-wrapper">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full py-3 rounded-full bg-[#E5C99B] text-[#120719] text-xs font-bold uppercase tracking-widest text-center shadow-lg mobile-cta-button cursor-pointer"
            >
              Book Private Appointment
            </button>
          </div>
        </div>
      )}

      </header>
    </>
  );
}
