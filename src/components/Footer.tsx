import type { MouseEvent } from 'react';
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
    <footer className="bg-[#11182B] text-white">
      {/* Signature Teal Top Hairline Accent */}
      <div className="h-1.5 w-full bg-[#0E8F98]" aria-hidden="true" />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/12">
          {/* Brand & Credentials (5 cols) */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <ClinicEmblem size={44} inverted />
              <div>
                <p className="text-base font-extrabold tracking-tight text-white">
                  {CLINIC_INFO.name}
                </p>
                <p className="font-serif italic text-base text-[#7BDCE2]">
                  {CLINIC_INFO.zuluTitle}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/70 max-w-sm">
              {CLINIC_INFO.doctorFullName} · {CLINIC_INFO.qualifications} · {CLINIC_INFO.mpNumber} ·{' '}
              {CLINIC_INFO.practiceNumber}.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-white/80">
              <a
                href={CLINIC_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#7BDCE2] underline underline-offset-4 transition-colors"
              >
                {t.footer.facebookPage}
              </a>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <a
                href={CLINIC_INFO.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#7BDCE2] underline underline-offset-4 transition-colors"
              >
                {t.footer.googleProfile}
              </a>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <a
                href={CLINIC_INFO.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#7BDCE2] underline underline-offset-4 transition-colors"
              >
                {t.footer.leaveReview}
              </a>
            </div>
          </div>

          {/* Navigation Mirror (3 cols) */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-white/60 mb-3">{t.footer.quickLinks}</p>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <a href="#services" onClick={handleLinkClick('#services')} className="hover:text-[#7BDCE2] transition-colors">
                  {t.footer.links.services}
                </a>
              </li>
              <li>
                <a href="#gallery" onClick={handleLinkClick('#gallery')} className="hover:text-[#7BDCE2] transition-colors">
                  {t.footer.links.gallery}
                </a>
              </li>
              <li>
                <a href="#medical-aid" onClick={handleLinkClick('#medical-aid')} className="hover:text-[#7BDCE2] transition-colors">
                  {t.footer.links.medicalAid}
                </a>
              </li>
              <li>
                <a href="#about" onClick={handleLinkClick('#about')} className="hover:text-[#7BDCE2] transition-colors">
                  {t.footer.links.about}
                </a>
              </li>
              <li>
                <a href="#testimonials" onClick={handleLinkClick('#testimonials')} className="hover:text-[#7BDCE2] transition-colors">
                  {t.footer.links.testimonials}
                </a>
              </li>
              <li>
                <a href="#book" onClick={handleLinkClick('#book')} className="hover:text-[#7BDCE2] transition-colors">
                  {t.footer.links.book}
                </a>
              </li>
              <li>
                <a href="#visit" onClick={handleLinkClick('#visit')} className="hover:text-[#7BDCE2] transition-colors">
                  {t.footer.links.visit}
                </a>
              </li>
            </ul>
          </div>

          {/* Exact Contact Strip matching the Bottom Bar of the Clinic Signage (4 cols) */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-white/60 mb-3">{t.footer.contactHours}</p>
            <div className="space-y-2 text-sm text-white/85">
              <p>
                {t.footer.callUsOn}{' '}
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="font-mono tabular-nums font-semibold text-white hover:text-[#7BDCE2] transition-colors"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>{' '}
                <span className="text-white/40">/</span>{' '}
                <a
                  href={CLINIC_INFO.secondaryPhoneHref}
                  className="font-mono tabular-nums font-semibold text-white hover:text-[#7BDCE2] transition-colors"
                >
                  {CLINIC_INFO.secondaryPhoneDisplay}
                </a>
              </p>
              <p>
                {t.footer.emailLabel}{' '}
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="font-mono text-xs sm:text-sm text-white hover:text-[#7BDCE2] transition-colors"
                >
                  {CLINIC_INFO.email}
                </a>
              </p>
              <p className="pt-2 text-xs text-white/70 leading-relaxed">
                {CLINIC_INFO.fullAddress}
              </p>
              <p className="font-mono tabular-nums text-[11px] text-white/55">
                GPS: {CLINIC_INFO.coordinatesDisplay}
              </p>
              <p className="pt-1 font-mono tabular-nums text-xs text-[#7BDCE2]">
                {CLINIC_INFO.hoursWeekday} · {CLINIC_INFO.hoursWeekend}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-white/55">
          <p>
            &copy; {new Date().getFullYear()} {CLINIC_INFO.name}. {t.footer.rights}
          </p>
          <p className="font-mono tabular-nums">
            {CLINIC_INFO.mpNumber} · {CLINIC_INFO.practiceNumber}
          </p>
        </div>
      </div>
    </footer>
  );
}
