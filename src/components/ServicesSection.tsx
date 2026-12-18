import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_SERVICES, type ClinicService } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceId: string) => void;
}

type CategoryFilter = 'all' | 'general' | 'maternal' | 'wellness';

export function ServicesSection({ onSelectServiceForBooking }: ServicesSectionProps) {
  const { isZulu, t } = useLanguage();
  const [category, setCategory] = useState<CategoryFilter>('all');

  const categoryTabs: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: t.services.tabs.all },
    { id: 'general', label: t.services.tabs.general },
    { id: 'maternal', label: t.services.tabs.maternal },
    { id: 'wellness', label: t.services.tabs.wellness },
  ];

  const filteredServices =
    category === 'all'
      ? CLINIC_SERVICES
      : CLINIC_SERVICES.filter((service) => service.category === category);

  const renderServiceCard = (service: ClinicService, index: number) => {
    const isMarquee = category === 'all' && service.featured;

    const primaryTitle = isZulu ? service.titleZu : service.titleEn;
    const secondaryTitle = isZulu ? service.titleEn : service.titleZu;
    const summaryText = isZulu ? service.summaryZu : service.summaryEn;
    const catLabel = isZulu ? service.categoryLabelZu : service.categoryLabel;

    return (
      <motion.article
        key={service.id}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.5,
          delay: Math.min(index * 0.04, 0.28),
          ease: [0.16, 1, 0.3, 1],
        }}
        className={`group clinic-card clinic-card-hover p-6 sm:p-8 flex flex-col justify-between ${
          isMarquee ? 'lg:col-span-2' : 'lg:col-span-1'
        }`}
      >
        <div>
          {/* Unboxed Metadata Row */}
          <div className="flex items-center justify-between gap-4 text-xs text-[#475569] mb-5">
            <div className="flex items-center gap-2">
              <span className="font-mono font-semibold text-[#0E8F98] tabular-nums">
                {service.number}.
              </span>
              <span aria-hidden="true" className="text-[#18223A]/25">
                ·
              </span>
              <span>{catLabel}</span>
            </div>
            <span className="font-mono tabular-nums text-[#64748B]">
              {service.duration}
            </span>
          </div>

          {/* Service Heading */}
          <h3
            className={`font-serif font-medium text-[#18223A] tracking-[-0.02em] leading-snug ${
              isMarquee ? 'text-2xl sm:text-[1.85rem]' : 'text-[1.35rem]'
            }`}
          >
            {primaryTitle}
          </h3>

          <p className="mt-1 font-serif italic text-base sm:text-lg text-[#0E8F98]">
            {secondaryTitle}
          </p>

          <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#475569]">
            {summaryText}
          </p>
        </div>

        <div className="mt-7 pt-5 border-t border-[#18223A]/8 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onSelectServiceForBooking(service.id)}
            className="inline-flex items-center gap-2 px-4 h-10 text-sm font-semibold clinic-btn-secondary clinic-btn-sm text-[#0A737A] hover:text-[#0E8F98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98]"
          >
            <span>{t.services.bookService}</span>
            <ArrowUpRight
              className="w-4 h-4 text-[#0E8F98] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </motion.article>
    );
  };

  return (
    <section
      id="services"
      className="py-20 lg:py-28 bg-[#F8FAFB] clinic-ambient-wash border-b border-[#18223A]/8"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header echoing the Hero */}
        <div className="pb-10 border-b border-[#18223A]/8">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#0A737A]">
              {t.services.kicker}
            </p>
            <h2 className="mt-3 font-serif font-normal tracking-[-0.028em] text-[clamp(2.1rem,3.8vw,3.35rem)] leading-[1.1] text-[#18223A]">
              <em className="italic text-[#0E8F98]">{t.services.headingSerif}</em>{' '}
              <span className="clinic-highlight">{t.services.headingSans}</span>
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              {t.services.intro}
            </p>
          </div>
        </div>

        {/* Hero-Matched Category Filter Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter medical services by category"
            className="inline-flex flex-wrap items-center gap-2.5"
          >
            {categoryTabs.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
                  className={`px-4 h-10 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98] ${
                    active
                      ? 'clinic-btn-primary clinic-btn-sm'
                      : 'clinic-btn-secondary clinic-btn-sm text-[#475569] hover:text-[#18223A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <p className="text-xs sm:text-sm text-[#64748B] font-mono tabular-nums">
            {t.services.showingPrefix} {filteredServices.length} {t.services.showingMiddle}{' '}
            {CLINIC_SERVICES.length} {t.services.showingSuffix}
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service, idx) => renderServiceCard(service, idx))}
        </div>
      </div>
    </section>
  );
}
