import { useState, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, useScroll, useSpring } from 'motion/react';
import { ClinicEmblem } from './ClinicEmblem';
import { CLINIC_INFO } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { useScrollContainer } from '../context/ScrollContainerContext';

interface NavbarProps {
  onBookClick: () => void;
}

export function Navbar({ onBookClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isZulu, toggleLanguage, t } = useLanguage();
  const { scrollContainerRef, scrollToSection } = useScrollContainer();
  const { scrollYProgress } = useScroll({ container: scrollContainerRef });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const navLinks = [
    { label: t.nav.services, href: '#services' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.gallery, href: '#gallery' },
    { label: t.nav.medicalAid, href: '#medical-aid' },
    { label: t.nav.visitUs, href: '#visit' },
  ];

  const handleBookAction = () => {
    setMobileMenuOpen(false);
    onBookClick();
  };

  const handleAnchorClick = (href: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    scrollToSection(href);
  };

  return (
    <header className="shrink-0 relative z-50 bg-white/95 backdrop-blur-md border-b border-[#18223A]/10">
      {/* Hairline scroll progress accent matching the clinic teal ribbon */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] w-full bg-[#0E8F98] origin-left"
        aria-hidden="true"
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={handleAnchorClick('#top')}
          className="flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98] focus-visible:ring-offset-2 rounded-sm min-w-0"
        >
          <ClinicEmblem size={32} />
          <span className="text-sm sm:text-base lg:text-lg font-extrabold tracking-tight text-[#18223A] truncate max-w-[165px] sm:max-w-none">
            {CLINIC_INFO.name}
          </span>
        </a>

        {/* Zone 2: 5 Concise Single-Line Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-[#475569]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleAnchorClick(link.href)}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#18223A] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#0E8F98] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98] focus-visible:ring-offset-4 rounded-xs"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Tactile EN/ZU On/Off Language Switch + Primary Action */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {/* Tactile Language On/Off Switch */}
          <button
            type="button"
            role="switch"
            aria-checked={isZulu}
            onClick={toggleLanguage}
            title={isZulu ? t.nav.switchToEn : t.nav.switchToZu}
            aria-label={isZulu ? t.nav.switchToEn : t.nav.switchToZu}
            className={`relative inline-flex items-center h-9 w-[82px] p-[3px] rounded-full border transition-colors duration-200 cursor-pointer shrink-0 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98] focus-visible:ring-offset-2 ${
              isZulu
                ? 'bg-[#0E8F98] border-[#0A737A]'
                : 'bg-[#EFF4F6] border-[#18223A]/20 hover:border-[#18223A]/40'
            }`}
          >
            <span
              aria-hidden="true"
              className={`absolute top-[3px] left-[3px] h-[28px] w-[36px] rounded-full shadow-xs transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isZulu ? 'translate-x-[38px] bg-white' : 'translate-x-0 bg-[#18223A]'
              }`}
            />
            <span
              className={`relative z-10 w-1/2 text-center font-mono text-[11px] font-bold tracking-wider leading-none transition-colors duration-150 whitespace-nowrap ${
                !isZulu ? 'text-white' : 'text-white/85'
              }`}
            >
              EN
            </span>
            <span
              className={`relative z-10 w-1/2 text-center font-mono text-[11px] font-bold tracking-wider leading-none transition-colors duration-150 whitespace-nowrap ${
                isZulu ? 'text-[#0A737A]' : 'text-[#475569]'
              }`}
            >
              ZU
            </span>
          </button>

          <button
            type="button"
            onClick={handleBookAction}
            className="hidden sm:inline-flex items-center justify-center px-4 lg:px-5 py-2 text-sm font-semibold text-white bg-[#18223A] hover:bg-[#0E8F98] transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98] focus-visible:ring-offset-2"
          >
            {t.nav.bookAppointment}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#18223A] hover:bg-[#18223A]/5 rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer (overlaid cleanly below pinned header) */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 z-50 bg-white border-t border-b border-[#18223A]/10 shadow-lg px-4 py-5 space-y-4">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleAnchorClick(link.href)}
                className="py-3 px-2 text-base font-medium text-[#18223A] hover:text-[#0E8F98] border-b border-[#18223A]/6 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={handleBookAction}
            className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#18223A] hover:bg-[#0E8F98] transition-colors rounded-sm cursor-pointer"
          >
            {t.nav.bookAppointment}
          </button>
        </div>
      )}
    </header>
  );
}
