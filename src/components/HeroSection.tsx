import { useRef } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ClinicEmblem } from './ClinicEmblem';
import { CLINIC_INFO } from '../data/clinicData';

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Smooth compositor-only parallax transforms
  const posterY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const emblemY = useTransform(scrollYProgress, [0, 1], [0, 26]);
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const backdropY = useTransform(scrollYProgress, [0, 1], [0, 64]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F8FAFB] border-b border-[#18223A]/10"
    >
      {/* Subtle architectural clinical hairline backdrop with slow parallax */}
      <motion.div
        style={{ y: backdropY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(24,34,58,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(24,34,58,0.035) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />
        <div className="absolute -top-32 right-0 w-[560px] h-[560px] rounded-full bg-[#0E8F98]/[0.05] blur-3xl" />
      </motion.div>

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Column (7 cols) */}
          <motion.div
            style={{ y: headlineY }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            {/* Unboxed Metadata Kicker */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-[#475569] mb-6">
              <span>Umzimkhulu, KwaZulu-Natal</span>
              <span aria-hidden="true" className="text-[#0E8F98]">·</span>
              <span className="font-mono text-[#18223A]">{CLINIC_INFO.qualifications}</span>
              <span aria-hidden="true" className="text-[#0E8F98]">·</span>
              <span>Open 7 Days</span>
            </div>

            {/* Luxury Editorial + Poster Display Lockup */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(2.35rem,4.6vw,4rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#18223A]"
            >
              DR MC ZULU
              <br />
              MEDICAL CENTRE
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 font-serif italic text-[clamp(1.65rem,2.8vw,2.35rem)] leading-tight text-[#0E8F98]"
            >
              {CLINIC_INFO.zuluTitle} — {CLINIC_INFO.tagline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-base sm:text-lg leading-relaxed text-[#475569] max-w-[58ch]"
            >
              {CLINIC_INFO.englishMission} Conveniently located inside De Bruyn Mall (Spar), Shop
              No. 16A on the R56 Main Street — delivering trusted family care, ultrasound scans,
              chronic disease management, IV Glow Drips, and same-day PDP medical fitness
              assessments.
            </motion.p>

            {/* Primary CTA + Quiet Direct Call Action */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-6"
            >
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#18223A] hover:bg-[#0E8F98] transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98] focus-visible:ring-offset-2"
              >
                <span>Book an Appointment</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2.5 py-2 text-sm sm:text-base font-semibold text-[#18223A] hover:text-[#0E8F98] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98] rounded-xs"
              >
                <Phone className="w-4 h-4 text-[#0E8F98]" aria-hidden="true" />
                <span className="font-mono tabular-nums">{CLINIC_INFO.phoneDisplay}</span>
              </a>
            </motion.div>

            {/* Quiet Unboxed Location Summary */}
            <div className="mt-10 pt-6 border-t border-[#18223A]/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#475569]">
              <span className="font-semibold text-[#18223A]">{CLINIC_INFO.addressLine1}</span>
              <span aria-hidden="true">·</span>
              <span>{CLINIC_INFO.addressLine2}</span>
            </div>
          </motion.div>

          {/* Right Column: Uniform Poster Monolith Mirroring the De Bruyn Mall Sign (5 cols) */}
          <motion.div
            style={{ y: posterY }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="w-full bg-white border border-[#18223A]/15 shadow-[0_24px_60px_-28px_rgba(24,34,58,0.18)] flex flex-col justify-between overflow-hidden">
              {/* Top Emblem + Sign Header */}
              <div className="px-7 pt-9 pb-7 text-center flex flex-col items-center">
                <motion.div style={{ y: emblemY }}>
                  <ClinicEmblem size={156} animatePulse />
                </motion.div>

                <p className="mt-6 text-xl sm:text-2xl font-extrabold tracking-[-0.02em] text-[#18223A] leading-tight">
                  DR MC ZULU MEDICAL CENTRE
                </p>
                <p className="mt-1 text-base sm:text-lg font-bold tracking-[0.04em] text-[#18223A]/90">
                  UDOKOTELA WABANTU
                </p>
                <p className="mt-2 font-mono text-xs tracking-wider text-[#475569]">
                  MBCHB CUBA/UP
                </p>
              </div>

              {/* Signature Horizontal Teal Bar straight off the Clinic Signage */}
              <div className="bg-[#0E8F98] px-5 py-3 text-center">
                <p className="font-mono tabular-nums text-xs sm:text-sm font-semibold tracking-wide text-[#11182B]">
                  {CLINIC_INFO.mpNumber} <span className="mx-1.5 opacity-60">|</span>{' '}
                  {CLINIC_INFO.practiceNumber}
                </p>
              </div>

              {/* Poster Service Preview */}
              <div className="px-7 py-6 text-center">
                <p className="font-serif italic text-2xl sm:text-[1.7rem] text-[#18223A] leading-none">
                  Medical Services
                </p>
                <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-left text-xs sm:text-[13px] text-[#334155]">
                  <span>■ Acute &amp; Chronic Illness</span>
                  <span>■ Family Planning</span>
                  <span>■ Medical Check-Up</span>
                  <span>■ HIV Counselling &amp; Testing</span>
                  <span>■ IV Glow Drips</span>
                  <span>■ Minor Surgical Procedures</span>
                  <span>■ Pregnancy Ultrasound</span>
                  <span>■ Medical Fitness &amp; PDP</span>
                </div>
              </div>

              {/* Deep Navy Sign Base Strip */}
              <div className="bg-[#18223A] px-6 py-4 text-center text-white">
                <p className="font-mono tabular-nums text-xs text-white/95">
                  Call: {CLINIC_INFO.phoneDisplay} · {CLINIC_INFO.email}
                </p>
                <p className="mt-1 text-[11px] text-white/75">
                  De Bruyn Mall (Spar), Shop 16A, Umzimkhulu
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-Width Signature Teal Registration & Hours Strip (Matches Poster Bar) */}
      <div className="bg-[#0E8F98] text-white border-t border-[#18223A]/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-white/25">
            <div className="lg:pr-6">
              <p className="font-mono tabular-nums text-base sm:text-lg font-semibold text-white">
                {CLINIC_INFO.mpNumber}
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-white/85">
                HPCSA Registered Practitioner
              </p>
            </div>
            <div className="lg:px-6">
              <p className="font-mono tabular-nums text-base sm:text-lg font-semibold text-white">
                1230670
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-white/85">
                Accredited Practice Number
              </p>
            </div>
            <div className="lg:px-6">
              <p className="font-mono tabular-nums text-base sm:text-lg font-semibold text-white">
                09:00 – 17:00
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-white/85">
                Monday to Friday Consultations
              </p>
            </div>
            <div className="lg:pl-6">
              <p className="font-mono tabular-nums text-base sm:text-lg font-semibold text-white">
                09:00 – 13:00
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-white/85">
                Saturday &amp; Sunday Care
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
