import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_SERVICES, type ClinicService } from '../data/clinicData';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceId: string) => void;
}

type LanguageView = 'bilingual' | 'en' | 'zu';
type CategoryFilter = 'all' | 'general' | 'maternal' | 'wellness';

const CATEGORY_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'general', label: 'General & Chronic' },
  { id: 'maternal', label: 'Maternal & Family' },
  { id: 'wellness', label: 'Wellness & Procedures' },
];

const LANGUAGE_TABS: { id: LanguageView; label: string }[] = [
  { id: 'bilingual', label: 'Bilingual' },
  { id: 'en', label: 'English' },
  { id: 'zu', label: 'isiZulu' },
];

export function ServicesSection({ onSelectServiceForBooking }: ServicesSectionProps) {
  const [language, setLanguage] = useState<LanguageView>('bilingual');
  const [category, setCategory] = useState<CategoryFilter>('all');

  const filteredServices =
    category === 'all'
      ? CLINIC_SERVICES
      : CLINIC_SERVICES.filter((service) => service.category === category);

  const renderServiceCard = (service: ClinicService, index: number) => {
    const isMarquee = category === 'all' && service.featured;

    const primaryTitle = language === 'zu' ? service.titleZu : service.titleEn;
    const secondaryTitle =
      language === 'bilingual' ? service.titleZu : null;
    const summaryText = language === 'zu' ? service.summaryZu : service.summaryEn;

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
              <span>{service.categoryLabel}</span>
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

          {secondaryTitle && (
            <p className="mt-1.5 font-serif italic text-lg text-[#0E8F98]">
              {secondaryTitle}
            </p>
          )}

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
            <span>Book this service</span>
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
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#18223A]/10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#475569]">
              Clinical Care · De Bruyn Mall, Umzimkhulu
            </p>
            <h2 className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="font-serif italic font-semibold text-[clamp(2.2rem,3.8vw,3.3rem)] text-[#0E8F98] leading-none">
                Medical Services
              </span>
              <span className="text-[clamp(1.65rem,2.6vw,2.25rem)] font-extrabold tracking-tight text-[#18223A] leading-tight">
                Silapha zonke izifo.
              </span>
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              Every service displayed on our clinic signage and community flyers is performed on-site
              by Dr MC Zulu in a private, calm, and hygienic clinical setting.
            </p>
          </div>

          {/* Interactive Language Switcher (Below the fold, clean segmented control) */}
          <div className="flex flex-col sm:items-end gap-2 shrink-0">
            <span className="text-xs font-medium text-[#64748B]">Service Language</span>
            <div
              role="group"
              aria-label="Service language display"
              className="inline-flex items-center p-1 bg-[#EFF4F6] border border-[#18223A]/10 rounded-sm"
            >
              {LANGUAGE_TABS.map((tab) => {
                const active = language === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setLanguage(tab.id)}
                    aria-pressed={active}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98] ${
                      active
                        ? 'bg-[#18223A] text-white'
                        : 'text-[#475569] hover:text-[#18223A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter medical services by category"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORY_TABS.map((tab) => {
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
            Showing {filteredServices.length} of {CLINIC_SERVICES.length} services
          </p>
        </div>

        {/* Asymmetric Bento Grid (11 items with 1 col-span-2 marquee = 12 grid cells = 4 balanced rows) */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service, idx) => renderServiceCard(service, idx))}
        </div>
      </div>
    </section>
  );
}
