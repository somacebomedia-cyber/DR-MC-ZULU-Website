import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ClinicEmblem } from './ClinicEmblem';
import { CLINIC_INFO } from '../data/clinicData';

const CREDENTIAL_ROWS = [
  {
    label: 'Practitioner',
    value: CLINIC_INFO.doctorName,
    detail: 'General Medical Practitioner · Udokotela Wabantu',
  },
  {
    label: 'Qualification',
    value: 'MBChB (Cuba / UP)',
    detail: 'Medical training in Cuba & University of Pretoria',
  },
  {
    label: 'HPCSA Number',
    value: CLINIC_INFO.mpNumber,
    detail: 'Health Professions Council of South Africa',
  },
  {
    label: 'Practice Number',
    value: '1230670',
    detail: 'Registered Independent Medical Practice',
  },
  {
    label: 'Operating Schedule',
    value: '7 Days a Week',
    detail: 'Mon–Fri 09:00–17:00 · Sat–Sun 09:00–13:00',
  },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Smooth horizontal parallax of the clinical ECG line art & subtle vertical float of the emblem
  const ecgX = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const emblemY = useTransform(scrollYProgress, [0, 1], [36, -36]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#18223A] text-white py-22 lg:py-32"
    >
      {/* Subtle scroll-linked geometric ECG pulse line across the navy canvas */}
      <motion.div
        style={{ x: ecgX }}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-0 right-0 -translate-y-1/2 opacity-[0.09]"
      >
        <svg
          viewBox="0 0 1440 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[120%] -ml-[10%] h-auto"
        >
          <path
            d="M0 118 H420 L452 118 L478 44 L506 196 L538 82 L558 134 L576 118 H980 L1012 118 L1038 44 L1066 196 L1098 82 L1118 134 L1136 118 H1440"
            stroke="#0E939C"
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
            <p className="text-xs sm:text-sm font-medium tracking-[0.02em] text-[#7BDCE2]">
              About the Practice · Umzimkhulu Community Care
            </p>

            <h2 className="mt-4 text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold tracking-tight leading-[1.1] text-white">
              Your Health, Our Priority.
            </h2>

            {/* Verbatim isiZulu mission from the clinic flyer */}
            <blockquote className="mt-8 pt-8 border-t border-white/15">
              <p className="font-serif italic text-[clamp(1.35rem,2.2vw,1.85rem)] leading-[1.45] text-white/95 tracking-[0.01em]">
                &ldquo;{CLINIC_INFO.zuluMission}&rdquo;
              </p>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-white/75 max-w-[60ch]">
                {CLINIC_INFO.englishMission} Trained through the Cuba–University of Pretoria
                medical programme (MBChB), Dr MC Zulu brings people-centred preventative medicine and
                thorough clinical diagnostics to families across Umzimkhulu and the Harry Gwala
                District.
              </p>
            </blockquote>

            {/* Three concrete clinical commitments separated cleanly by hairlines */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-white/15">
              <div>
                <p className="font-mono text-xs text-[#7BDCE2] tabular-nums">01.</p>
                <p className="mt-2 text-base font-semibold text-white">Bilingual Clarity</p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                  Consultations conducted comfortably in isiZulu or English so every diagnosis and
                  prescription is clearly understood.
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-[#7BDCE2] tabular-nums">02.</p>
                <p className="mt-2 text-base font-semibold text-white">On-Site Diagnostics</p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                  Pregnancy ultrasound scans, rapid testing, minor procedures, and PDP assessments
                  completed without leaving town.
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-[#7BDCE2] tabular-nums">03.</p>
                <p className="mt-2 text-base font-semibold text-white">Weekend Access</p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                  Open Saturday and Sunday mornings until 13:00 for working families, travellers,
                  and urgent weekend care.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Parallax Emblem Medallion & Structured Credentials (5 cols) */}
          <motion.div
            style={{ y: emblemY }}
            className="lg:col-span-5 bg-[#11182B] border border-white/12 p-7 sm:p-9"
          >
            <div className="flex items-center gap-5 pb-7 border-b border-white/12">
              <ClinicEmblem size={76} inverted />
              <div>
                <p className="text-lg font-extrabold tracking-tight text-white">
                  {CLINIC_INFO.doctorName}
                </p>
                <p className="font-serif italic text-lg text-[#7BDCE2]">
                  {CLINIC_INFO.zuluTitle}
                </p>
              </div>
            </div>

            <dl className="mt-6 divide-y divide-white/10">
              {CREDENTIAL_ROWS.map((row) => (
                <div key={row.label} className="py-4 first:pt-1 last:pb-0">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-xs font-medium text-white/60">{row.label}</dt>
                    <dd className="font-mono tabular-nums text-sm font-semibold text-white text-right">
                      {row.value}
                    </dd>
                  </div>
                  <p className="mt-1 text-xs text-white/55">{row.detail}</p>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
