import type { MouseEvent } from 'react';
import SculptureHero from '@/components/ui/liquid-sculpture-hero';
import { CLINIC_INFO } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import desktopSculptureImg from '../assets/images/clinic_liquid_sculpture_desktop_cropped.jpg';
import mobileSculptureImg from '../assets/images/clinic_liquid_sculpture_mobile_cropped.jpg';

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  const { t } = useLanguage();

  const accentLine = `${CLINIC_INFO.zuluTitle} — ${t.hero.tagline}`;

  const handleBookClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onBookClick();
  };

  return (
    <div id="top" className="relative bg-[#F8FAFB] border-b border-[#18223A]/10">
      <SculptureHero
        src={desktopSculptureImg}
        mobileSrc={mobileSculptureImg}
        imageAlt={t.hero.sculptureAlt}
        showNav={false}
        showCredit={false}
        backdropText=""
        loadFonts={false}
        theme="light"
        themeToggle={false}
        background="#F8FAFB"
        textColor="#18223A"
        accentColor="#0E8F98"
        headingFont='"Plus Jakarta Sans", system-ui, -apple-system, sans-serif'
        accentFont='"Cormorant Garamond", Georgia, serif'
        bodyFont='"Plus Jakarta Sans", system-ui, -apple-system, sans-serif'
        height="max(680px, calc(100svh - 64px))"
        eyebrow={`${t.hero.locationKicker} · ${CLINIC_INFO.qualifications} · ${t.hero.openDays}`}
        headline={`Dr MC Zulu Medical Centre\n${accentLine}`}
        headlineAccent={accentLine}
        body={t.hero.sculptSummary}
        primaryCta={{
          label: t.hero.bookCta,
          href: '#book',
          onClick: handleBookClick,
        }}
        secondaryCta={{
          label: `${t.hero.callCtaPrefix} ${CLINIC_INFO.phoneDisplay}`,
          href: CLINIC_INFO.phoneHref,
        }}
        hint={t.hero.sculptHint}
        hintTouch={t.hero.sculptHintTouch}
        sculptureScale={1}
        mobileSculptureScale={1}
        sculptureY={0}
        interactive
        strength={1.05}
        radius={220}
        particleDensity={1.0}
        particleSpread={1.0}
        turbulence={1.0}
        liquid={1.0}
        streaks
        returnSpeed={1.05}
        ambient
        ambientIntensity={0.45}
        intro
      />

      {/* Full-Width Signature Teal Registration & Hours Strip */}
      <div className="bg-[#0E8F98] text-white border-t border-[#18223A]/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-white/25">
            <div className="lg:pr-6">
              <p className="font-mono tabular-nums text-base sm:text-lg font-semibold text-white">
                {CLINIC_INFO.mpNumber}
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-white/85">
                {t.hero.stripHp}
              </p>
            </div>
            <div className="lg:px-6">
              <p className="font-mono tabular-nums text-base sm:text-lg font-semibold text-white">
                {CLINIC_INFO.practiceNumberCode}
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-white/85">
                {t.hero.stripPractice}
              </p>
            </div>
            <div className="lg:px-6">
              <p className="font-mono tabular-nums text-base sm:text-lg font-semibold text-white">
                09:00 – 17:00
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-white/85">
                {t.hero.stripWeekday}
              </p>
            </div>
            <div className="lg:pl-6">
              <p className="font-mono tabular-nums text-base sm:text-lg font-semibold text-white">
                09:00 – 13:00
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-white/85">
                {t.hero.stripWeekend}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
