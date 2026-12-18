import type { MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ClinicEmblem } from './ClinicEmblem';
import { CLINIC_INFO } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { useScrollContainer } from '../context/ScrollContainerContext';

export function Footer() {
  const { t } = useLanguage();
  const { scrollToSection } = useScrollContainer();

  const handleLinkClick = (href: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToSection(href);
  };

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#F2F9FA] to-[#E9F5F6] text-[#18223A] border-t border-[#0E8F98]/15">
      {/* Soft ambient pastel-teal glow echoing the hero */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 -bottom-24 w-[360px] h-[360px] rounded-full bg-[#93DCE2]/22 blur-3xl" />
        <div className="absolute -right-16 top-0 w-[320px] h-[320px] rounded-full bg-[#C2E6EE]/24 blur-3xl" />
      </div>

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#18223A]/10">
          {/* Brand & Credentials (5 cols) */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <ClinicEmblem size={44} />
              <div>
                <p className="font-serif text-lg font-medium tracking-[-0.015em] text-[#18223A]">
                  {CLINIC_INFO.name}
                </p>
                <p className="font-serif italic text-base text-[#0E8F98]">
                  {CLINIC_INFO.zuluTitle}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#475569] max-w-sm">
              {CLINIC_INFO.doctorFullName} · {CLINIC_INFO.qualifications} · {CLINIC_INFO.mpNumber} ·{' '}
              {CLINIC_INFO.practiceNumber}.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs text-[#18223A]">
              <a
                href={CLINIC_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-3.5 h-9 font-semibold clinic-btn-secondary clinic-btn-sm text-[#0A737A] hover:text-[#0E8F98]"
              >
                {t.footer.facebookPage}
              </a>
              <a
                href={CLINIC_INFO.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-3.5 h-9 font-semibold clinic-btn-secondary clinic-btn-sm text-[#0A737A] hover:text-[#0E8F98]"
              >
                {t.footer.googleProfile}
              </a>
              <a
                href={CLINIC_INFO.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-3.5 h-9 font-semibold clinic-btn-primary clinic-btn-sm"
              >
                {t.footer.leaveReview}
              </a>
            </div>
          </div>

          {/* Navigation Mirror (3 cols) */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-[#0A737A] mb-3">{t.footer.quickLinks}</p>
            <ul className="space-y-2.5 text-sm text-[#475569]">
              <li>
                <a href="#services" onClick={handleLinkClick('#services')} className="hover:text-[#0E8F98] transition-colors">
                  {t.footer.links.services}
                </a>
              </li>
              <li>
                <a href="#gallery" onClick={handleLinkClick('#gallery')} className="hover:text-[#0E8F98] transition-colors">
                  {t.footer.links.gallery}
                </a>
              </li>
              <li>
                <a href="#medical-aid" onClick={handleLinkClick('#medical-aid')} className="hover:text-[#0E8F98] transition-colors">
                  {t.footer.links.medicalAid}
                </a>
              </li>
              <li>
                <a href="#about" onClick={handleLinkClick('#about')} className="hover:text-[#0E8F98] transition-colors">
                  {t.footer.links.about}
                </a>
              </li>
              <li>
                <a href="#testimonials" onClick={handleLinkClick('#testimonials')} className="hover:text-[#0E8F98] transition-colors">
                  {t.footer.links.testimonials}
                </a>
              </li>
              <li>
                <a href="#book" onClick={handleLinkClick('#book')} className="hover:text-[#0E8F98] transition-colors">
                  {t.footer.links.book}
                </a>
              </li>
              <li>
                <a href="#visit" onClick={handleLinkClick('#visit')} className="hover:text-[#0E8F98] transition-colors">
                  {t.footer.links.visit}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Hours Column (4 cols) */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-[#0A737A] mb-3">{t.footer.contactHours}</p>
            <div className="space-y-2 text-sm text-[#475569]">
              <p>
                {t.footer.callUsOn}{' '}
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="font-mono tabular-nums font-semibold text-[#18223A] hover:text-[#0E8F98] transition-colors"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>{' '}
                <span className="text-[#18223A]/30">/</span>{' '}
                <a
                  href={CLINIC_INFO.secondaryPhoneHref}
                  className="font-mono tabular-nums font-semibold text-[#18223A] hover:text-[#0E8F98] transition-colors"
                >
                  {CLINIC_INFO.secondaryPhoneDisplay}
                </a>
              </p>
              <p>
                {t.footer.emailLabel}{' '}
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="font-mono text-xs sm:text-sm text-[#18223A] hover:text-[#0E8F98] transition-colors"
                >
                  {CLINIC_INFO.email}
                </a>
              </p>
              <p className="pt-2 text-xs text-[#475569] leading-relaxed">
                {CLINIC_INFO.fullAddress}
              </p>
              <p className="font-mono tabular-nums text-[11px] text-[#64748B]">
                GPS: {CLINIC_INFO.coordinatesDisplay}
              </p>
              <p className="pt-1 font-mono tabular-nums text-xs font-semibold text-[#0A737A]">
                {CLINIC_INFO.hoursWeekday} · {CLINIC_INFO.hoursWeekend}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#64748B]">
          <p>
            &copy; {new Date().getFullYear()} {CLINIC_INFO.name}. {t.footer.rights}
          </p>
          <p className="font-mono tabular-nums text-[#475569]">
            {CLINIC_INFO.mpNumber} · {CLINIC_INFO.practiceNumber}
          </p>
        </div>

        {/* Permanent Website Designer Attribution */}
        <div className="mt-6 pt-5 border-t border-[#18223A]/10 flex justify-center">
          <a
            href="https://www.spaceheadai.co.za"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Designed by SpaceHead AI — visit www.spaceheadai.co.za"
            className="group inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-2xl text-xs text-[#475569] hover:text-[#18223A] hover:bg-white/65 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98] focus-visible:ring-offset-2"
          >
            <img
              src="/assets/aistudio/SpaceHead_AI_NEW_LOGO__2__f5660a46.png"
              alt="SpaceHead AI logo"
              referrerPolicy="no-referrer"
              className="h-11 w-auto object-contain shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5"
            />
            <span className="inline-flex items-center gap-1 whitespace-nowrap">
              <span>{t.footer.designedBy}</span>
              <span className="font-semibold text-[#18223A] group-hover:text-[#0E8F98] transition-colors">
                SpaceHead AI
              </span>
              <ArrowUpRight
                className="w-3.5 h-3.5 text-[#0E8F98] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
