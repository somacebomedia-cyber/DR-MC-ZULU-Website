import { useState } from 'react';
import { ArrowRight, MessageSquare, Phone, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CLINIC_INFO, MEDICAL_AID_OPTIONS } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';

interface MedicalAidSectionProps {
  onSelectPaymentForBooking: (paymentMethodId: string) => void;
}

export function MedicalAidSection({ onSelectPaymentForBooking }: MedicalAidSectionProps) {
  const { isZulu, t } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>(MEDICAL_AID_OPTIONS[0].id);

  const activeScheme =
    MEDICAL_AID_OPTIONS.find((item) => item.id === selectedId) ?? MEDICAL_AID_OPTIONS[0];

  const activeName = isZulu ? activeScheme.nameZu : activeScheme.name;
  const activeShortLabel = isZulu ? activeScheme.shortLabelZu : activeScheme.shortLabel;
  const activeStatus = isZulu ? activeScheme.statusLabelZu : activeScheme.statusLabel;
  const activeSummary = isZulu ? activeScheme.summaryZu : activeScheme.summary;
  const activePlanNote = isZulu ? activeScheme.planNoteZu : activeScheme.planNote;
  const activeRequirements = isZulu ? activeScheme.requirementsZu : activeScheme.requirements;

  const whatsappVerifyHref = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
    activeScheme.whatsappMessage
  )}`;

  return (
    <section
      id="medical-aid"
      className="py-20 lg:py-28 bg-[#F8FAFB] clinic-ambient-wash border-b border-[#18223A]/8"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#18223A]/8">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#0A737A]">
              {t.medicalAid.kicker} · {CLINIC_INFO.practiceNumber}
            </p>
            <h2 className="mt-3 font-serif font-normal tracking-[-0.028em] text-[clamp(2.1rem,3.6vw,3.2rem)] text-[#18223A] leading-[1.1]">
              {t.medicalAid.heading}
            </h2>
            <p className="mt-3 text-base text-[#475569] leading-relaxed">
              {t.medicalAid.intro}
            </p>
          </div>

          <div className="shrink-0 text-left lg:text-right">
            <p className="text-xs font-medium text-[#64748B]">{t.medicalAid.claimRefLabel}</p>
            <p className="mt-1 font-mono tabular-nums text-base sm:text-lg font-semibold text-[#0E8F98]">
              {CLINIC_INFO.practiceNumberCode} · {CLINIC_INFO.mpNumber}
            </p>
          </div>
        </div>

        {/* Interactive Scheme Selector + Verification Details Panel */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Scheme Selector Roster (5 cols) */}
          <div
            role="tablist"
            aria-label="Select a medical aid or payment option"
            className="lg:col-span-5 clinic-card p-3 flex flex-col justify-between gap-2"
          >
            {MEDICAL_AID_OPTIONS.map((option) => {
              const isSelected = option.id === activeScheme.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(option.id)}
                  className={`w-full text-left px-4 py-4 rounded-2xl transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98] ${
                    isSelected
                      ? 'bg-[#E8F5F6] text-[#18223A] ring-1 ring-[#0E8F98]/28 shadow-[0_8px_20px_-14px_rgba(14,143,152,0.5)]'
                      : 'bg-transparent text-[#18223A] hover:bg-[#F4FAFB]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span
                      className={`text-sm sm:text-base font-semibold ${
                        isSelected ? 'text-[#0A737A]' : 'text-[#18223A]'
                      }`}
                    >
                      {isZulu ? option.nameZu : option.name}
                    </span>
                    <span
                      className={`font-mono text-xs tabular-nums shrink-0 ${
                        isSelected ? 'text-[#0E8F98] font-semibold' : 'text-[#64748B]'
                      }`}
                    >
                      {option.number}
                    </span>
                  </div>
                  <p
                    className={`mt-1 text-xs ${
                      isSelected ? 'text-[#2E5E63]' : 'text-[#475569]'
                    }`}
                  >
                    {isZulu ? option.statusLabelZu : option.statusLabel}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Scheme Details & Direct Actions (7 cols) */}
          <div className="lg:col-span-7 clinic-card p-7 sm:p-10 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeScheme.id}-${isZulu ? 'zu' : 'en'}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#475569]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#0E8F98]">
                    <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{activeStatus}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums text-[#18223A]">
                    {CLINIC_INFO.practiceNumber}
                  </span>
                </div>

                <h3 className="mt-4 font-serif font-medium tracking-[-0.02em] text-2xl sm:text-[1.95rem] text-[#18223A] leading-snug">
                  {activeName}
                </h3>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#475569]">
                  {activeSummary}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  {activePlanNote}
                </p>

                <div className="mt-7 pt-6 border-t border-[#18223A]/8">
                  <p className="text-xs font-semibold text-[#18223A]">
                    {t.medicalAid.whatToBringPrefix} {activeShortLabel}
                  </p>
                  <ul className="mt-3.5 space-y-2.5 text-sm text-[#475569]">
                    {activeRequirements.map((req, idx) => (
                      <li key={req} className="flex items-start gap-2.5">
                        <span className="font-mono tabular-nums text-xs font-semibold text-[#0E8F98] mt-0.5 shrink-0">
                          0{idx + 1}.
                        </span>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Primary & Secondary Action Strip */}
            <div className="mt-9 pt-6 border-t border-[#18223A]/8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onSelectPaymentForBooking(activeScheme.id)}
                className="inline-flex items-center gap-2 px-6 h-12 text-sm font-semibold clinic-btn-primary whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98] focus-visible:ring-offset-2"
              >
                <span>
                  {t.medicalAid.bookWithPrefix} {activeShortLabel}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={whatsappVerifyHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 h-12 text-sm font-semibold clinic-btn-secondary whitespace-nowrap shrink-0"
              >
                <MessageSquare className="w-4 h-4 text-[#0E8F98]" aria-hidden="true" />
                <span>{t.medicalAid.verifyWhatsApp}</span>
              </a>

              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 h-12 text-sm font-semibold clinic-btn-secondary whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 text-[#0E8F98]" aria-hidden="true" />
                <span className="font-mono tabular-nums">{CLINIC_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
