import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ClinicEmblem } from './ClinicEmblem';
import { CLINIC_INFO } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { useScrollContainer } from '../context/ScrollContainerContext';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const { t } = useLanguage();
  const { scrollContainerRef } = useScrollContainer();
  const { scrollYProgress } = useScroll({
    container: scrollContainerRef,
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Smooth horizontal parallax of the clinical ECG line art & subtle vertical float of the emblem
  const ecgX = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const emblemY = useTransform(scrollYProgress, [0, 1], [36, -36]);

  const credentialRows = [
    {
      label: t.about.credentials[0].label,
      value: CLINIC_INFO.doctorFullName,
      detail: t.about.credentials[0].detail,
    },
    {
      label: t.about.credentials[1].label,
      value: 'MBChB (Cuba / UP)',
      detail: t.about.credentials[1].detail,
    },
    {
      label: t.about.credentials[2].label,
      value: CLINIC_INFO.mpNumber,
      detail: t.about.credentials[2].detail,
    },
    {
      label: t.about.credentials[3].label,
      value: CLINIC_INFO.practiceNumberCode,
      detail: t.about.credentials[3].detail,
    },
    {
      label: t.about.credentials[4].label,
      value: t.about.credentials[4].value,
      detail: t.about.credentials[4].detail,
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#EFF8F9] via-[#F7FCFC] to-white text-[#18223A] py-22 lg:py-32 border-b border-[#18223A]/8"
    >
      {/* Soft ambient pastel-teal light washes echoing the hero atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-12 w-[420px] h-[420px] rounded-full bg-[#93DCE2]/22 blur-3xl" />
        <div className="absolute -right-24 bottom-8 w-[460px] h-[460px] rounded-full bg-[#C2E6EE]/28 blur-3xl" />
      </div>

      {/* Subtle scroll-linked geometric ECG pulse line across the light mist canvas */}
      <motion.div
        style={{ x: ecgX }}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-0 right-0 -translate-y-1/2 opacity-[0.14]"
      >
        <svg
          viewBox="0 0 1440 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[120%] -ml-[10%] h-auto"
        >
          <path
            d="M0 118 H420 L452 118 L478 44 L506 196 L538 82 L558 134 L576 118 H980 L1012 118 L1038 44 L1066 196 L1098 82 L1118 134 L1136 118 H1440"
            stroke="#0E8F98"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Mission Statement & Philosophy (7 cols) */}
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-medium text-[#0A737A]">
              {t.about.kicker}
            </p>

            <h2 className="mt-3 font-serif font-normal tracking-[-0.028em] text-[clamp(2.1rem,3.8vw,3.3rem)] leading-[1.1] text-[#18223A]">
              {t.about.heading}
            </h2>

            {/* Verbatim isiZulu mission from the clinic flyer */}
            <blockquote className="mt-8 pt-8 border-t border-[#18223A]/10">
              <p className="font-serif italic text-[clamp(1.35rem,2.2vw,1.85rem)] leading-[1.45] text-[#0A737A]">
                &ldquo;{CLINIC_INFO.zuluMission}&rdquo;
              </p>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#475569] max-w-[60ch]">
                {t.about.bioParagraph}
              </p>
            </blockquote>

            {/* Three concrete clinical commitments separated cleanly by hairlines */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[#18223A]/10">
              {t.about.commitments.map((item, idx) => (
                <div key={item.title}>
                  <p className="font-mono text-xs font-semibold text-[#0E8F98] tabular-nums">
                    0{idx + 1}.
                  </p>
                  <p className="mt-2 text-base font-semibold text-[#18223A]">{item.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{item.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Parallax Portrait Medallion & Structured Credentials (5 cols) */}
          <motion.div
            style={{ y: emblemY }}
            className="lg:col-span-5 clinic-card p-7 sm:p-9"
          >
            <div className="flex items-center gap-5 pb-7 border-b border-[#18223A]/8">
              {!portraitFailed ? (
                <div className="w-[84px] h-[84px] p-1 rounded-2xl border border-[#0E8F98]/22 bg-[#EFF8F9] shadow-xs shrink-0">
                  <img
                    src={CLINIC_INFO.doctorPortraitSrc}
                    alt={`${CLINIC_INFO.doctorFullName} — ${CLINIC_INFO.zuluTitle}`}
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="w-full h-full object-cover object-top rounded-[12px]"
                  />
                </div>
              ) : (
                <ClinicEmblem size={76} />
              )}
              <div>
                <p className="font-serif text-xl font-medium tracking-[-0.015em] text-[#18223A]">
                  {CLINIC_INFO.doctorFullName}
                </p>
                <p className="font-serif italic text-lg text-[#0E8F98]">
                  {CLINIC_INFO.zuluTitle}
                </p>
              </div>
            </div>

            <dl className="mt-6 divide-y divide-[#18223A]/8">
              {credentialRows.map((row) => (
                <div key={row.label} className="py-4 first:pt-1 last:pb-0">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-xs font-medium text-[#64748B]">{row.label}</dt>
                    <dd className="font-mono tabular-nums text-sm font-semibold text-[#18223A] text-right">
                      {row.value}
                    </dd>
                  </div>
                  <p className="mt-1 text-xs text-[#475569]">{row.detail}</p>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
