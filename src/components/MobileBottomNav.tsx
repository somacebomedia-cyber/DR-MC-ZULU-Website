import { useEffect, useState } from 'react';
import { Calendar, Home, MapPin, Phone, Stethoscope } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { useScrollContainer } from '../context/ScrollContainerContext';

type BottomTabId = 'home' | 'services' | 'book' | 'visit';

const SECTION_TO_TAB: { id: string; tab: BottomTabId }[] = [
  { id: 'top', tab: 'home' },
  { id: 'services', tab: 'services' },
  { id: 'about', tab: 'services' },
  { id: 'gallery', tab: 'services' },
  { id: 'medical-aid', tab: 'services' },
  { id: 'testimonials', tab: 'services' },
  { id: 'book', tab: 'book' },
  { id: 'visit', tab: 'visit' },
];

export function MobileBottomNav() {
  const { t } = useLanguage();
  const { scrollContainerRef, scrollToSection } = useScrollContainer();
  const [activeTab, setActiveTab] = useState<BottomTabId>('home');

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    let rafId = 0;

    const computeActiveTab = () => {
      const scrollY = container.scrollTop;
      const viewportHeight = container.clientHeight;
      const docHeight = container.scrollHeight;
      const containerTop = container.getBoundingClientRect().top;

      if (scrollY < 120) {
        setActiveTab('home');
        return;
      }

      if (scrollY + viewportHeight >= docHeight - 96) {
        setActiveTab('visit');
        return;
      }

      const threshold = viewportHeight * 0.42;
      let resolved: BottomTabId = 'home';

      for (const entry of SECTION_TO_TAB) {
        const el = document.getElementById(entry.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top - containerTop <= threshold) {
          resolved = entry.tab;
        }
      }

      setActiveTab(resolved);
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        computeActiveTab();
      });
    };

    computeActiveTab();
    container.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      container.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [scrollContainerRef]);

  const navigateToSection = (sectionId: string, tab: BottomTabId) => {
    setActiveTab(tab);
    scrollToSection(sectionId);
  };

  const isBookActive = activeTab === 'book';

  return (
    <nav
      aria-label={t.mobileNav.ariaLabel}
      className="shrink-0 relative z-40 md:hidden bg-white/92 backdrop-blur-md border-t border-[#18223A]/8 shadow-[0_-10px_30px_-16px_rgba(14,143,152,0.18)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 items-center h-[62px] max-w-lg mx-auto px-1.5">
        {/* 1. Home */}
        <button
          type="button"
          onClick={() => navigateToSection('top', 'home')}
          aria-current={activeTab === 'home' ? 'location' : undefined}
          className={`relative flex flex-col items-center justify-center gap-1 min-h-[48px] min-w-[44px] rounded-2xl transition-transform duration-150 active:scale-[0.96] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0E8F98] ${
            activeTab === 'home' ? 'text-[#0E8F98]' : 'text-[#475569] hover:text-[#18223A]'
          }`}
        >
          <span
            aria-hidden="true"
            className={`absolute top-0 left-1/2 -translate-x-1/2 h-[2px] w-7 rounded-full transition-opacity duration-150 ${
              activeTab === 'home' ? 'bg-[#0E8F98] opacity-100' : 'opacity-0'
            }`}
          />
          <Home className="w-[20px] h-[20px]" strokeWidth={activeTab === 'home' ? 2.25 : 1.9} aria-hidden="true" />
          <span className="text-[10.5px] sm:text-[11px] font-semibold leading-none whitespace-nowrap shrink-0">
            {t.mobileNav.home}
          </span>
        </button>

        {/* 2. Services */}
        <button
          type="button"
          onClick={() => navigateToSection('services', 'services')}
          aria-current={activeTab === 'services' ? 'location' : undefined}
          className={`relative flex flex-col items-center justify-center gap-1 min-h-[48px] min-w-[44px] rounded-2xl transition-transform duration-150 active:scale-[0.96] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0E8F98] ${
            activeTab === 'services' ? 'text-[#0E8F98]' : 'text-[#475569] hover:text-[#18223A]'
          }`}
        >
          <span
            aria-hidden="true"
            className={`absolute top-0 left-1/2 -translate-x-1/2 h-[2px] w-7 rounded-full transition-opacity duration-150 ${
              activeTab === 'services' ? 'bg-[#0E8F98] opacity-100' : 'opacity-0'
            }`}
          />
          <Stethoscope
            className="w-[20px] h-[20px]"
            strokeWidth={activeTab === 'services' ? 2.25 : 1.9}
            aria-hidden="true"
          />
          <span className="text-[10.5px] sm:text-[11px] font-semibold leading-none whitespace-nowrap shrink-0">
            {t.mobileNav.services}
          </span>
        </button>

        {/* 3. Highlighted Centre Book Action matching Hero Primary Button */}
        <div className="flex items-center justify-center px-1">
          <button
            type="button"
            onClick={() => navigateToSection('book', 'book')}
            aria-current={isBookActive ? 'location' : undefined}
            className={`w-full min-h-[48px] min-w-[48px] px-2 flex flex-col items-center justify-center gap-1 rounded-[14px] transition-all duration-150 active:scale-[0.96] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98] focus-visible:ring-offset-1 ${
              isBookActive
                ? 'bg-[#0A737A] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_10px_22px_-10px_rgba(14,143,152,0.8)] ring-2 ring-[#0E8F98]/25'
                : 'bg-[#0E8F98] hover:bg-[#0A737A] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_10px_22px_-10px_rgba(14,143,152,0.72)]'
            }`}
          >
            <Calendar className="w-[19px] h-[19px]" strokeWidth={2.2} aria-hidden="true" />
            <span className="text-[10.5px] sm:text-[11px] font-bold leading-none whitespace-nowrap shrink-0">
              {t.mobileNav.book}
            </span>
          </button>
        </div>

        {/* 4. Visit */}
        <button
          type="button"
          onClick={() => navigateToSection('visit', 'visit')}
          aria-current={activeTab === 'visit' ? 'location' : undefined}
          className={`relative flex flex-col items-center justify-center gap-1 min-h-[48px] min-w-[44px] rounded-2xl transition-transform duration-150 active:scale-[0.96] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0E8F98] ${
            activeTab === 'visit' ? 'text-[#0E8F98]' : 'text-[#475569] hover:text-[#18223A]'
          }`}
        >
          <span
            aria-hidden="true"
            className={`absolute top-0 left-1/2 -translate-x-1/2 h-[2px] w-7 rounded-full transition-opacity duration-150 ${
              activeTab === 'visit' ? 'bg-[#0E8F98] opacity-100' : 'opacity-0'
            }`}
          />
          <MapPin
            className="w-[20px] h-[20px]"
            strokeWidth={activeTab === 'visit' ? 2.25 : 1.9}
            aria-hidden="true"
          />
          <span className="text-[10.5px] sm:text-[11px] font-semibold leading-none whitespace-nowrap shrink-0">
            {t.mobileNav.visit}
          </span>
        </button>

        {/* 5. Direct Call Reception */}
        <a
          href={CLINIC_INFO.phoneHref}
          aria-label={`${t.mobileNav.call} Dr MC Zulu Medical Centre ${CLINIC_INFO.phoneDisplay}`}
          className="relative flex flex-col items-center justify-center gap-1 min-h-[48px] min-w-[44px] rounded-2xl text-[#18223A] hover:text-[#0E8F98] transition-transform duration-150 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0E8F98]"
        >
          <Phone className="w-[20px] h-[20px] text-[#0E8F98]" strokeWidth={2.1} aria-hidden="true" />
          <span className="text-[10.5px] sm:text-[11px] font-semibold leading-none whitespace-nowrap shrink-0">
            {t.mobileNav.call}
          </span>
        </a>
      </div>
    </nav>
  );
}
