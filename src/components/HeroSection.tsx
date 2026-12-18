import type { CSSProperties, MouseEvent } from 'react';
import { ColdEmailCrowdHero, type Reach } from '@/components/ui/cold-email-crowd-hero';
import { ClinicEmblem } from './ClinicEmblem';
import { CLINIC_INFO } from '../data/clinicData';
import { useLanguage } from '../context/LanguageContext';

interface HeroSectionProps {
  onBookClick: () => void;
}

const CLINIC_REACH_EN: Reach[] = [
  {
    tag: 'Ultrasound',
    tc: 'route',
    signal: 'Expectant mother seeking a scan in Umzimkhulu',
    lab: 'Clinic · Same-day scan',
    line: 'Private pregnancy ultrasound ready at Shop 16A —',
    rtag: 'Booked',
    rc: 'route',
    reply: 'Thank you, see Dr Zulu Thursday at 10:00!',
  },
  {
    tag: 'PDP Fitness',
    tc: 'caution',
    signal: 'Driver needs same-day PDP medical certification',
    lab: 'Clinic · Walk-in',
    line: 'Bring your ID & PDP form — open 7 days a week —',
    rtag: 'Confirmed',
    rc: 'route',
    reply: 'On my way to De Bruyn Mall for 11:30.',
  },
  {
    tag: 'Family Care',
    tc: 'plain',
    signal: 'Parent looking for a weekend doctor near Spar',
    lab: 'Clinic · Sat–Sun',
    line: 'Dr MC Zulu is open Saturday & Sunday until 13:00 —',
    rtag: 'Relieved',
    rc: 'route',
    reply: 'Coming in with my child this morning!',
  },
  {
    tag: 'IV Glow Drip',
    tc: 'caution',
    signal: 'Patient enquiring about wellness drip & check-up',
    lab: 'Clinic · Wellness',
    line: 'Doctor-supervised IV Glow Drips & full check-ups —',
    rtag: 'Interested',
    rc: 'plain',
    reply: 'Can we schedule a slot for Friday afternoon?',
  },
];

const CLINIC_REACH_ZU: Reach[] = [
  {
    tag: 'Ultrasound',
    tc: 'route',
    signal: 'Umama okhulelwe udinga i-scan eMzimkhulu',
    lab: 'Umtholampilo · Namuhla',
    line: 'I-Ultrasound yokukhulelwa iyatholakala ku-Shop 16A —',
    rtag: 'Kubhukiwe',
    rc: 'route',
    reply: 'Siyabonga, sizobonana noDkt. Zulu ngoLwesine ngo-10:00!',
  },
  {
    tag: 'PDP Fitness',
    tc: 'caution',
    signal: 'Umshayeli udinga isitifiketi se-PDP namuhla',
    lab: 'Umtholampilo · Ngokushesha',
    line: 'Phatha i-ID nefomu le-PDP — sivula izinsuku eziyisi-7 —',
    rtag: 'Kuqinisekisiwe',
    rc: 'route',
    reply: 'Sengisendleleni eya e-De Bruyn Mall ngo-11:30.',
  },
  {
    tag: 'Umndeni',
    tc: 'plain',
    signal: 'Umzali ufuna udokotela ovula ngempelasonto',
    lab: 'Umtholampilo · Mgqib–Sonto',
    line: 'UDkt. MC Zulu uvula ngoMgqibelo nangeSonto kuze kube ngu-13:00 —',
    rtag: 'Kujabulisa',
    rc: 'route',
    reply: 'Siza nengane yami ekuseni namuhla!',
  },
  {
    tag: 'IV Glow Drip',
    tc: 'caution',
    signal: 'Isiguli sibuza nge-Glow Drip nokuhlolwa kwempilo',
    lab: 'Umtholampilo · Impilo',
    line: 'I-Glow Drip ephephile nokuhlolwa okuphelele nodokotela —',
    rtag: 'Kuyathakazelisa',
    rc: 'plain',
    reply: 'Singabhuka ngoLwesihlanu ntambama?',
  },
];

const CLINIC_HERO_THEME = {
  '--base': '#F8FAFB',
  '--c1': '#93DCE2',
  '--c2': '#7CCBD1',
  '--c3': '#C2E6EE',
  '--c4': '#E8F5F6',
  '--ac': '14,143,152',
  '--route2': '#0A737A',
  '--tint': '#E8F5F6',
  '--rline': '#CBEBEE',
  '--ink': '#18223A',
  '--ink2': '#2E3D5A',
  '--muted': '#475569',
} as CSSProperties;

export function HeroSection({ onBookClick }: HeroSectionProps) {
  const { isZulu, t } = useLanguage();

  const handleBookClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onBookClick();
  };

  const headline = (
    <>
      <span className="w">Dr MC Zulu</span>{' '}
      <span className="w ph p1">Medical Centre</span>
      <br />
      <span className="w">
        <em className="ph p2">{CLINIC_INFO.zuluTitle}</em>
      </span>{' '}
      <span className="w">—</span>{' '}
      <span className="w ph p3">{isZulu ? 'Impilo Yakho Kuqala!' : t.hero.tagline}</span>
    </>
  );

  return (
    <div id="top" className="relative bg-[#F8FAFB] border-b border-[#18223A]/10">
      <ColdEmailCrowdHero
        brand={CLINIC_INFO.name}
        showNav={false}
        style={CLINIC_HERO_THEME}
        data={isZulu ? CLINIC_REACH_ZU : CLINIC_REACH_EN}
        kicker={`${t.hero.locationKicker} · ${CLINIC_INFO.qualifications} · ${t.hero.openDays}`}
        headline={headline}
        lead={t.hero.sculptSummary}
        primaryCta={{
          label: t.hero.bookCta,
          href: '#book',
          onClick: handleBookClick,
        }}
        secondaryCta={{
          label: `${t.hero.callCtaPrefix} ${CLINIC_INFO.phoneDisplay}`,
          href: CLINIC_INFO.phoneHref,
        }}
        beaconContent={<ClinicEmblem size={42} showOuterRing />}
        replyIcon="whatsapp"
      />

      {/* Plush Floating Frosted Registration & Operating Hours Card */}
      <div className="relative bg-[#F8FAFB] px-4 sm:px-6 lg:px-8 py-6">
        <div className="max-w-[1200px] mx-auto clinic-card backdrop-blur-md px-6 sm:px-8 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#18223A]/10">
            <div className="lg:pr-6">
              <p className="font-mono tabular-nums text-base sm:text-lg font-semibold text-[#0E8F98]">
                {CLINIC_INFO.mpNumber}
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-[#475569]">
                {t.hero.stripHp}
              </p>
            </div>
            <div className="lg:px-6">
              <p className="font-mono tabular-nums text-base sm:text-lg font-semibold text-[#0E8F98]">
                {CLINIC_INFO.practiceNumberCode}
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-[#475569]">
                {t.hero.stripPractice}
              </p>
            </div>
            <div className="lg:px-6">
              <p className="font-mono tabular-nums text-base sm:text-lg font-semibold text-[#18223A]">
                09:00 – 17:00
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-[#475569]">
                {t.hero.stripWeekday}
              </p>
            </div>
            <div className="lg:pl-6">
              <p className="font-mono tabular-nums text-base sm:text-lg font-semibold text-[#18223A]">
                09:00 – 13:00
              </p>
              <p className="mt-0.5 text-xs sm:text-sm text-[#475569]">
                {t.hero.stripWeekend}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
