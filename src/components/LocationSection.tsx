import { useRef, useState } from 'react';
import { Check, Copy, ExternalLink, MapPin } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ClinicEmblem, WayfindingArrow } from './ClinicEmblem';
import { CLINIC_INFO } from '../data/clinicData';

export function LocationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const { scrollYProgress } = useScroll({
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

  return (
    <section id="visit" ref={sectionRef} className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Indawo ka Dokotela Wayfinding & Directions (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#475569]">
                Directions &amp; Clinic Location · R56 Main Street
              </p>

              <h2 className="mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold tracking-tight text-[#18223A] leading-tight">
                Find us at De Bruyn Mall.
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

              {/* Exact Physical Address */}
              <div className="mt-8 space-y-2">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#0E8F98] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-lg sm:text-xl font-bold text-[#18223A]">
                      {CLINIC_INFO.addressLine1}
                    </p>
                    <p className="text-base text-[#475569]">{CLINIC_INFO.addressLine2}</p>
                  </div>
                </div>
              </div>

              {/* Practical Landmark Steps for Umzimkhulu Visitors */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#18223A]/10">
                <div>
                  <p className="font-mono text-xs text-[#0E8F98] font-semibold">01. Arrival</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                    Turn into De Bruyn Mall directly off the R56 Main Street in central Umzimkhulu,
                    at the Spar shopping complex with convenient on-site parking.
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-[#0E8F98] font-semibold">02. Inside the Mall</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                    Follow our white-and-teal standing sign with the blue heart emblem inside the
                    mall walkway straight to Shop No. 16A.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Controls */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={CLINIC_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#18223A] hover:bg-[#0E8F98] transition-colors rounded-sm whitespace-nowrap shrink-0"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#18223A] bg-[#F8FAFB] hover:bg-[#EFF4F6] border border-[#18223A]/15 transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E8F98]"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#0E8F98]" aria-hidden="true" />
                    <span>Address Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#0E8F98]" aria-hidden="true" />
                    <span>Copy Address</span>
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
              <span>Look for this sign inside De Bruyn Mall (Spar)</span>
              <span className="font-mono font-semibold text-[#18223A] shrink-0">Shop 16A</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
