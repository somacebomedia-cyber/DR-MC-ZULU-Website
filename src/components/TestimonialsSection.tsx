import { useState, useEffect, type FormEvent } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle2, ExternalLink, Plus, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CLINIC_INFO,
  CLINIC_SERVICES,
  INITIAL_TESTIMONIALS,
  type PatientTestimonial,
} from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';

const STORAGE_KEY = 'drmczulu_patient_testimonials_v1';

export function TestimonialsSection() {
  const { isZulu, t } = useLanguage();
  const [testimonials, setTestimonials] = useState<PatientTestimonial[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as PatientTestimonial[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          return [...parsed, ...INITIAL_TESTIMONIALS];
        }
      }
    } catch {
      // Fall back to default testimonials if localStorage is unavailable
    }
    return INITIAL_TESTIMONIALS;
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [patientName, setPatientName] = useState('');
  const [area, setArea] = useState('');
  const [service, setService] = useState(CLINIC_SERVICES[0].titleEn);
  const [quote, setQuote] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const current = testimonials[activeIndex] ?? testimonials[0];

  useEffect(() => {
    if (activeIndex >= testimonials.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, testimonials.length]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const handleSubmitReview = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    const trimmedName = patientName.trim();
    const trimmedArea = area.trim();
    const trimmedQuote = quote.trim();

    if (trimmedName.length < 2) {
      setFormError(t.testimonials.nameError);
      return;
    }
    if (trimmedQuote.length < 20) {
      setFormError(t.testimonials.quoteError);
      return;
    }

    const now = new Date();
    const monthYear = now.toLocaleDateString('en-ZA', {
      month: 'long',
      year: 'numeric',
    });

    const newEntry: PatientTestimonial = {
      id: `user-${Date.now()}`,
      patientName: trimmedName,
      roleAndArea: trimmedArea ? `Patient · ${trimmedArea}` : 'Patient · Umzimkhulu',
      service,
      dateLabel: `Visited ${monthYear}`,
      quote: trimmedQuote,
      outcome: 'Submitted directly by a clinic patient.',
    };

    try {
      const existingRaw = localStorage.getItem(STORAGE_KEY);
      const existing = existingRaw ? (JSON.parse(existingRaw) as PatientTestimonial[]) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([newEntry, ...existing]));
    } catch {
      // Continue with in-memory state if storage fails
    }

    setTestimonials((prev) => [newEntry, ...prev]);
    setActiveIndex(0);
    setPatientName('');
    setArea('');
    setQuote('');
    setShowForm(false);
    setSubmittedNotice(true);
  };

  return (
    <section
      id="testimonials"
      className="py-20 lg:py-28 bg-white border-b border-[#18223A]/10"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#18223A]/10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#475569]">
              {t.testimonials.kicker}
            </p>
            <h2 className="mt-3 text-[clamp(2rem,3.5vw,3rem)] font-extrabold tracking-tight text-[#18223A] leading-tight">
              {t.testimonials.heading}
            </h2>
            <p className="mt-3 text-base text-[#475569] leading-relaxed">
              {t.testimonials.intro}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={CLINIC_INFO.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#18223A] hover:bg-[#0E8F98] rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98]"
            >
              <span>{t.testimonials.reviewOnGoogle}</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => {
                setShowForm((prev) => !prev);
                setSubmittedNotice(false);
                setFormError('');
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#18223A] bg-[#F8FAFB] hover:bg-[#EFF4F6] border border-[#18223A]/15 rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98]"
            >
              {showForm ? (
                <>
                  <X className="w-4 h-4" aria-hidden="true" />
                  <span>{t.testimonials.closeForm}</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 text-[#0E8F98]" aria-hidden="true" />
                  <span>{t.testimonials.shareExperience}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Submission Confirmation Notice */}
        {submittedNotice && (
          <div
            role="status"
            className="mt-6 p-4 bg-[#E8F5F6] border border-[#0E8F98]/30 flex items-center gap-3 text-sm text-[#18223A]"
          >
            <CheckCircle2 className="w-5 h-5 text-[#0E8F98] shrink-0" aria-hidden="true" />
            <span>{t.testimonials.submittedNotice}</span>
          </div>
        )}

        {/* Interactive Review Submission Drawer */}
        <AnimatePresence initial={false}>
          {showForm && (
            <motion.form
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              onSubmit={handleSubmitReview}
              className="mt-8 p-6 sm:p-8 bg-[#F8FAFB] border border-[#18223A]/12"
            >
              <h3 className="text-lg font-bold text-[#18223A]">{t.testimonials.formTitle}</h3>
              <p className="mt-1 text-sm text-[#475569]">{t.testimonials.formSubtitle}</p>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label
                    htmlFor="review-name"
                    className="block text-xs font-semibold text-[#18223A] mb-1.5"
                  >
                    {t.testimonials.fullNameLabel}
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="e.g. Lindiwe Mthembu"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#18223A]/20 focus:border-[#0E8F98] focus:outline-none focus:ring-2 focus:ring-[#0E8F98]/20 rounded-xs"
                  />
                </div>

                <div>
                  <label
                    htmlFor="review-area"
                    className="block text-xs font-semibold text-[#18223A] mb-1.5"
                  >
                    {t.testimonials.areaLabel}
                  </label>
                  <input
                    id="review-area"
                    type="text"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder="e.g. Umzimkhulu, Clydesdale, Ibisi"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#18223A]/20 focus:border-[#0E8F98] focus:outline-none focus:ring-2 focus:ring-[#0E8F98]/20 rounded-xs"
                  />
                </div>

                <div>
                  <label
                    htmlFor="review-service"
                    className="block text-xs font-semibold text-[#18223A] mb-1.5"
                  >
                    {t.testimonials.serviceLabel}
                  </label>
                  <select
                    id="review-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#18223A]/20 focus:border-[#0E8F98] focus:outline-none focus:ring-2 focus:ring-[#0E8F98]/20 rounded-xs"
                  >
                    {CLINIC_SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.titleEn}>
                        {isZulu ? svc.titleZu : svc.titleEn}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="review-quote"
                  className="block text-xs font-semibold text-[#18223A] mb-1.5"
                >
                  {t.testimonials.experienceLabel}
                </label>
                <textarea
                  id="review-quote"
                  rows={3}
                  required
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  placeholder={t.testimonials.experiencePlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#18223A]/20 focus:border-[#0E8F98] focus:outline-none focus:ring-2 focus:ring-[#0E8F98]/20 rounded-xs"
                />
              </div>

              {formError && (
                <p role="alert" className="mt-3 text-sm font-medium text-red-700">
                  {formError}
                </p>
              )}

              <div className="mt-5 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 text-sm font-medium text-[#475569] hover:text-[#18223A] cursor-pointer"
                >
                  {t.testimonials.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#18223A] hover:bg-[#0E8F98] transition-colors rounded-sm cursor-pointer"
                >
                  {t.testimonials.publish}
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Editorial Testimonial Spotlight + Selectable Patient Roster */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Active Spotlight Quote (8 cols) */}
          <div className="lg:col-span-8 bg-[#F8FAFB] border border-[#18223A]/12 p-7 sm:p-11 flex flex-col justify-between min-h-[340px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Clean Unboxed Metadata */}
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#475569]">
                  <span className="font-semibold text-[#0E8F98]">{current.service}</span>
                  <span aria-hidden="true">·</span>
                  <span>{current.dateLabel}</span>
                </div>

                <blockquote className="mt-6 font-serif text-[clamp(1.45rem,2.3vw,2.05rem)] leading-[1.42] text-[#18223A]">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                <p className="mt-6 text-sm font-medium text-[#475569]">
                  {t.testimonials.outcomeLabel}{' '}
                  <span className="text-[#18223A]">{current.outcome}</span>
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 pt-6 border-t border-[#18223A]/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-base font-bold text-[#18223A]">{current.patientName}</p>
                <p className="text-xs sm:text-sm text-[#475569]">{current.roleAndArea}</p>
              </div>

              <div className="flex items-center gap-2">
                <span className="font-mono tabular-nums text-xs text-[#64748B] mr-2">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(testimonials.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="w-10 h-10 inline-flex items-center justify-center bg-white border border-[#18223A]/15 text-[#18223A] hover:border-[#0E8F98] hover:text-[#0E8F98] transition-colors rounded-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="w-10 h-10 inline-flex items-center justify-center bg-white border border-[#18223A]/15 text-[#18223A] hover:border-[#0E8F98] hover:text-[#0E8F98] transition-colors rounded-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Patient Story Index (4 cols) */}
          <div className="lg:col-span-4 border border-[#18223A]/12 divide-y divide-[#18223A]/10 bg-white flex flex-col justify-between">
            {testimonials.slice(0, 5).map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  className={`w-full text-left px-5 py-4 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0E8F98] ${
                    isSelected
                      ? 'bg-[#18223A] text-white'
                      : 'bg-white text-[#18223A] hover:bg-[#F8FAFB]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-bold truncate">{item.patientName}</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums shrink-0 ${
                        isSelected ? 'text-[#7BDCE2]' : 'text-[#64748B]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  <p
                    className={`mt-1 text-xs truncate ${
                      isSelected ? 'text-white/75' : 'text-[#475569]'
                    }`}
                  >
                    {item.service}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
