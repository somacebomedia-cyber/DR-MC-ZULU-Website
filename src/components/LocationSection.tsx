import { useRef, useState } from 'react';
import { Check, Copy, ExternalLink, Globe, MapPin, Navigation } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ClinicEmblem, WayfindingArrow } from './ClinicEmblem';
import { CLINIC_INFO } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';
import { useScrollContainer } from '../context/ScrollContainerContext';

export function LocationSection() {
  const { t } = useLanguage();
  const { scrollContainerRef } = useScrollContainer();
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const [copiedCoords, setCopiedCoords] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    container: scrollContainerRef,
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Signature horizontal wayfinding arrow glides gently forward as the user scrolls
  const arrowX = useTransform(scrollYProgress, [0, 1], [-24, 24]);
  const signY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CLINIC_INFO.fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleCopyCoords = async () => {
    try {
      await navigator.clipboard.writeText(CLINIC_INFO.coordinatesDisplay);
      setCopiedCoords(true);
      setTimeout(() => setCopiedCoords(false), 2500);
    } catch {
      setCopiedCoords(false);
    }
  };

  return (
    <section id="visit" ref={sectionRef} className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Indawo ka Dokotela Wayfinding, GPS & Official Channels (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#475569]">{t.location.kicker}</p>

              <h2 className="mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold tracking-tight text-[#18223A] leading-tight">
                {t.location.heading}
              </h2>

              {/* Exact Wayfinding Motif from the Standing Sign */}
              <div className="mt-7 py-6 border-y border-[#18223A]/12">
                <p className="font-mono text-xs sm:text-sm font-semibold tracking-[0.14em] text-[#18223A]">
                  INDAWO KA DOKOTELA
                </p>
                <motion.div style={{ x: arrowX }} className="mt-3 max-w-[380px] text-[#18223A]">
                  <WayfindingArrow className="w-full h-auto" />
                </motion.div>
              </div>

              {/* Exact Physical Address & Verified GPS Coordinates */}
              <div className="mt-8 space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#0E8F98] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-lg sm:text-xl font-bold text-[#18223A]">
                      {CLINIC_INFO.addressLine1}
                    </p>
                    <p className="text-base text-[#475569]">{CLINIC_INFO.addressLine2}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#64748B]">
                      <span className="font-mono tabular-nums text-[#18223A]">
                        GPS: {CLINIC_INFO.coordinatesDisplay}
                      </span>
                      <span aria-hidden="true">·</span>
                      <button
                        type="button"
                        onClick={handleCopyCoords}
                        className="inline-flex items-center gap-1 font-semibold text-[#0E8F98] hover:text-[#18223A] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98] rounded-xs"
                      >
                        {copiedCoords ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t.location.gpsCopied}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t.location.copyGps}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Practical Landmark Steps for Umzimkhulu Visitors */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#18223A]/10">
                <div>
                  <p className="font-mono text-xs text-[#0E8F98] font-semibold">
                    {t.location.step1Label}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                    {t.location.step1Body}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-[#0E8F98] font-semibold">
                    {t.location.step2Label}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                    {t.location.step2Body}
                  </p>
                </div>
              </div>

              {/* Official Online Presence: Google Business Profile & Facebook Page */}
              <div className="mt-7 pt-6 border-t border-[#18223A]/10">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#18223A]">
                  <Globe className="w-4 h-4 text-[#0E8F98] shrink-0" aria-hidden="true" />
                  <span>{t.location.onlineProfiles}</span>
                </div>
                <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <a
                    href={CLINIC_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-4 bg-[#F8FAFB] border border-[#18223A]/12 hover:border-[#0E8F98] transition-colors flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#18223A] group-hover:text-[#0E8F98] transition-colors">
                        {t.location.facebookTitle}
                      </span>
                      <ExternalLink
                        className="w-4 h-4 text-[#64748B] group-hover:text-[#0E8F98] shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                      {t.location.facebookDesc}
                    </p>
                  </a>

                  <a
                    href={CLINIC_INFO.googleBusinessUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-4 bg-[#F8FAFB] border border-[#18223A]/12 hover:border-[#0E8F98] transition-colors flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#18223A] group-hover:text-[#0E8F98] transition-colors">
                        {t.location.googleTitle}
                      </span>
                      <ExternalLink
                        className="w-4 h-4 text-[#64748B] group-hover:text-[#0E8F98] shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                      {t.location.googleDesc}
                    </p>
                  </a>
                </div>
              </div>
            </div>

            {/* Action Controls */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={CLINIC_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#18223A] hover:bg-[#0E8F98] transition-colors rounded-sm whitespace-nowrap shrink-0"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>{t.location.mapsDirections}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#18223A] bg-[#F8FAFB] hover:bg-[#EFF4F6] border border-[#18223A]/15 transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98]"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#0E8F98]" aria-hidden="true" />
                    <span>{t.location.addressCopied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#0E8F98]" aria-hidden="true" />
                    <span>{t.location.copyAddress}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Authentic De Bruyn Mall Standing Sign Photo with Parallax (5 cols) */}
          <motion.div
            style={{ y: signY }}
            className="lg:col-span-5 flex flex-col justify-between bg-[#F8FAFB] border border-[#18223A]/12 p-4 sm:p-5"
          >
            <div className="relative flex-1 min-h-[380px] overflow-hidden bg-[#EFF4F6]">
              {!imageFailed ? (
                <img
                  src={CLINIC_INFO.signImageSrc}
                  alt="Dr MC Zulu Medical Centre standing sign inside De Bruyn Mall (Spar), Shop No. 16A, Umzimkhulu"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full min-h-[380px] flex flex-col items-center justify-center p-8 text-center bg-white">
                  <ClinicEmblem size={112} />
                  <p className="mt-5 text-lg font-extrabold text-[#18223A]">
                    DR MC ZULU MEDICAL CENTRE
                  </p>
                  <p className="mt-1 text-sm text-[#475569]">{CLINIC_INFO.addressLine1}</p>
                </div>
              )}
            </div>

            <div className="pt-4 flex items-center justify-between gap-4 text-xs text-[#475569]">
              <span>{t.location.signCaption}</span>
              <span className="font-mono font-semibold text-[#18223A] shrink-0">Shop 16A</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
