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
        className={`group bg-white border border-[#18223A]/12 hover:border-[#0E8F98] transition-colors duration-200 p-6 sm:p-8 flex flex-col justify-between ${
          isMarquee ? 'lg:col-span-2 bg-[#FFFFFF]' : 'lg:col-span-1'
        }`}
      >
        <div>
          {/* Unboxed Metadata Row */}
          <div className="flex items-center justify-between gap-4 text-xs text-[#475569] mb-5">
            <div className="flex items-center gap-2">
              <span className="font-mono font-semibold text-[#0E8F98] tabular-nums">
                {service.number}.
              </span>
              <span>{catLabel}</span>
            </div>
            <span className="font-mono tabular-nums text-[#64748B]">
              {service.duration}
            </span>
          </div>

          {/* Service Heading */}
          <h3
            className={`font-bold text-[#18223A] tracking-tight leading-snug ${
              isMarquee ? 'text-2xl sm:text-[1.7rem]' : 'text-xl'
            }`}
          >
            {primaryTitle}
          </h3>

          <p className="mt-1.5 font-serif italic text-lg text-[#0E8F98]">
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
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#18223A] group-hover:text-[#0E8F98] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98] rounded-xs"
          >
            <span>{t.services.bookService}</span>
            <ArrowUpRight
              className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </motion.article>
    );
  };

  return (
    <section id="services" className="py-20 lg:py-28 bg-[#F8FAFB]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header echoing the Standing Sign & Flyer */}
        <div className="pb-10 border-b border-[#18223A]/10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#475569]">
              {t.services.kicker}
            </p>
            <h2 className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="font-serif italic font-semibold text-[clamp(2.2rem,3.8vw,3.3rem)] text-[#0E8F98] leading-none">
                {t.services.headingSerif}
              </span>
              <span className="text-[clamp(1.65rem,2.6vw,2.25rem)] font-extrabold tracking-tight text-[#18223A] leading-tight">
                {t.services.headingSans}
              </span>
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              {t.services.intro}
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter medical services by category"
            className="flex flex-wrap items-center gap-2"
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
                  className={`px-4 py-2 text-sm font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98] ${
                    active
                      ? 'bg-[#0E8F98] text-white'
                      : 'bg-white text-[#475569] border border-[#18223A]/12 hover:border-[#18223A]/30 hover:text-[#18223A]'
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
