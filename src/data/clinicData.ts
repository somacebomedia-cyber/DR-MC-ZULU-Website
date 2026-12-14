export interface ClinicService {
  id: string;
  number: string;
  category: 'general' | 'maternal' | 'wellness';
  categoryLabel: string;
  titleEn: string;
  titleZu: string;
  summaryEn: string;
  summaryZu: string;
  featured?: boolean;
  duration: string;
}

export interface PatientTestimonial {
  id: string;
  patientName: string;
  roleAndArea: string;
  service: string;
  dateLabel: string;
  quote: string;
  outcome: string;
}

export interface BookedAppointment {
  reference: string;
  fullName: string;
  phone: string;
  email: string;
  serviceId: string;
  serviceName: string;
  visitType: string;
  date: string;
  timeSlot: string;
  notes: string;
  createdAt: string;
}

export const CLINIC_INFO = {
  name: 'Dr MC Zulu Medical Centre',
  shortName: 'Dr MC Zulu',
  zuluTitle: 'Udokotela Wabantu',
  tagline: 'Your Health, Our Priority!',
  zuluMission:
    'KwaDokotela MC ZULU MEDICAL CENTRE, sibeka impilo yakho nenhlalakahle yakho phambili. Ithimba lethu elizinikele likulungele ukuhlinzeka ngokunakekelwa kwezempilo okuphakeme okuhambisana nezidingo zakho.',
  englishMission:
    'At Dr MC Zulu Medical Centre, we put your health and wellbeing first. Our dedicated team is ready to provide high-quality healthcare tailored to your needs.',
  doctorName: 'Dr MC Zulu',
  qualifications: 'MBChB (Cuba / UP)',
  mpNumber: 'MP 0963038',
  practiceNumber: 'Practice No. 1230670',
  phoneDisplay: '063 917 5615',
  phoneHref: 'tel:+27639175615',
  whatsappNumber: '27639175615',
  email: 'mncedisizulu@icloud.com',
  addressLine1: 'De Bruyn Mall (Spar), Shop No. 16A',
  addressLine2: 'R56 Main Street, Umzimkhulu, 3297',
  fullAddress: 'De Bruyn Mall (Spar), Shop No. 16A, R56 Main Street, Umzimkhulu, 3297',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=De+Bruyn+Mall+Spar+R56+Main+Street+Umzimkhulu+3297',
  hoursWeekday: 'Mon – Fri: 09:00 – 17:00',
  hoursWeekend: 'Sat – Sun: 09:00 – 13:00',
  wayfindingLabel: 'Indawo ka Dokotela',
  signImageSrc: '/assets/aistudio/IMG_20250803_104004_343_1930b22c.jpg',
};

export const CLINIC_SERVICES: ClinicService[] = [
  {
    id: 'acute-chronic',
    number: '01',
    category: 'general',
    categoryLabel: 'General & Chronic',
    titleEn: 'Acute & Chronic Illness',
    titleZu: 'Izifo zabantu abadala',
    summaryEn:
      'Thorough diagnosis, tailored treatment plans, and continuous monitoring for hypertension, diabetes, asthma, infections, and everyday adult illnesses.',
    summaryZu:
      'Ukuhlolwa nokwelashwa kwezifo eziphuthumayo nezihlala isikhathi eside kubantu abadala, okubandakanya umfutho wegazi, ushukela, nezifo zokuphefumula.',
    featured: true,
    duration: '20 – 30 min',
  },
  {
    id: 'pediatrics',
    number: '02',
    category: 'general',
    categoryLabel: 'General & Chronic',
    titleEn: "Children's Health & Pediatrics",
    titleZu: 'Izifo zabantwana',
    summaryEn:
      'Gentle, attentive medical care for infants, toddlers, and school-going children — from respiratory infections and fevers to growth monitoring.',
    summaryZu:
      'Ukunakekelwa kwezempilo okunomusa kwabantwana nezinsana, ukulapha imikhuhlane, imifiva, nokubheka ukukhula kwabo kahle.',
    duration: '20 min',
  },
  {
    id: 'antenatal-ultrasound',
    number: '03',
    category: 'maternal',
    categoryLabel: 'Maternal & Family',
    titleEn: 'Pregnancy Care & Ultrasound Scans',
    titleZu: 'Abantu abakhulelwe · Ultrasound Scan sokukhulelwa',
    summaryEn:
      'Antenatal consultations paired with on-site pregnancy ultrasound scans to track baby development, estimate due dates, and reassure expectant mothers.',
    summaryZu:
      'Ukunakekelwa kwabomama abakhulelwe kanye ne-Ultrasound Scan sokukhulelwa ukuze kuqinisekiswe impilo yomama nengane.',
    duration: '30 min',
  },
  {
    id: 'family-planning',
    number: '04',
    category: 'maternal',
    categoryLabel: 'Maternal & Family',
    titleEn: 'Family Planning & Implant Removal',
    titleZu: 'Ukuhlela / Implant removal',
    summaryEn:
      'Confidential reproductive health counselling, contraceptive injections and prescriptions, and safe clinical contraceptive implant removal.',
    summaryZu:
      'Ukwelulekwa ngokuhlela umndeni ngokuyimfihlo, izindlela zokuvimbela inzalo, kanye nokukhishwa kwe-implant ngokuphepha.',
    duration: '20 min',
  },
  {
    id: 'medical-checkup',
    number: '05',
    category: 'general',
    categoryLabel: 'General & Chronic',
    titleEn: 'Comprehensive Medical Check-Up',
    titleZu: 'Ukuhlolwa kwempilo jikelele',
    summaryEn:
      'Complete preventative screenings including blood pressure, glucose, cardiovascular auscultation, and personalised wellness guidance.',
    summaryZu:
      'Ukuhlolwa komzimba wonke ukuthola izimpawu zezifo zisakhula ukuze uhlale uphilile unyaka wonke.',
    duration: '30 min',
  },
  {
    id: 'hiv-counselling',
    number: '06',
    category: 'maternal',
    categoryLabel: 'Maternal & Family',
    titleEn: 'HIV Counselling & Testing',
    titleZu: 'Ukwelulekwa nokuhlolwa kweHIV',
    summaryEn:
      'Private, respectful rapid HIV testing, pre- and post-test counselling, prevention options, and ongoing supportive clinical care.',
    summaryZu:
      'Ukuhlolwa kweHIV ngokuyimfihlo, ukwelulekwa ngenhlonipho, kanye nosizo lokunakekelwa okuqhubekayo.',
    duration: '25 min',
  },
  {
    id: 'iv-glow-drips',
    number: '07',
    category: 'wellness',
    categoryLabel: 'Wellness & Procedures',
    titleEn: 'IV Glow Drips & Vitamin Infusions',
    titleZu: 'iDrip yeskhumba (Glow drip)',
    summaryEn:
      'Doctor-supervised intravenous hydration and skin-radiance vitamin drips designed to replenish energy, immunity, and healthy skin glow.',
    summaryZu:
      'iDrip yeskhumba (Glow drip) elawulwa udokotela yokuvuselela amandla omzimba, amasosha omzimba, nokukhanya kwesikhumba.',
    duration: '40 min',
  },
  {
    id: 'minor-surgery-ukusoka',
    number: '08',
    category: 'wellness',
    categoryLabel: 'Wellness & Procedures',
    titleEn: 'Minor Surgical Procedures & Circumcision',
    titleZu: 'Ukusoka nokuhlinzwa okuncane',
    summaryEn:
      'Sterile in-room procedures including medical male circumcision (Ukusoka), wound suturing, abscess drainage, and post-procedure follow-ups.',
    summaryZu:
      'Ukusoka ngokuphepha ngaphansi kwezindinganiso zezokwelapha, ukuthungwa kwamanxeba, nokunye ukuhlinzwa okuncane.',
    duration: '35 – 45 min',
  },
  {
    id: 'joint-injections',
    number: '09',
    category: 'wellness',
    categoryLabel: 'Wellness & Procedures',
    titleEn: 'Bone & Joint Pain Injections',
    titleZu: 'Umjovo wamathambo',
    summaryEn:
      'Targeted clinical relief for stubborn joint inflammation, arthritis flare-ups, and musculoskeletal stiffness affecting daily movement.',
    summaryZu:
      'Umjovo wamathambo osiza ukudambisa ubuhlungu bamalunga, ukuvuvuka, nokubambeka komzimba ukuze ukwazi ukuhamba kahle.',
    duration: '20 min',
  },
  {
    id: 'pdp-medical-fitness',
    number: '10',
    category: 'general',
    categoryLabel: 'General & Chronic',
    titleEn: 'Medical Fitness Forms & PDP',
    titleZu: 'PDP / Medical fitness',
    summaryEn:
      'Same-day certified medical examinations for Professional Driving Permits (PrDP/PDP), pre-employment fitness, and institutional medical forms.',
    summaryZu:
      'Ukuhlolwa kwempilo nokugcwaliswa kwamafomu e-PDP kanye nezitifiketi zokusebenza ngosuku olufanayo.',
    duration: '20 min',
  },
  {
    id: 'weight-loss',
    number: '11',
    category: 'wellness',
    categoryLabel: 'Wellness & Procedures',
    titleEn: 'Medical Weight Loss',
    titleZu: 'Ukwehlisa isisindo ngokuphepha',
    summaryEn:
      'Doctor-guided weight management combining metabolic assessment, realistic nutritional plans, and safe clinical support.',
    summaryZu:
      'Uhlelo oluqondiswa udokotela lokwehlisa isisindo ngokuphepha, ukulawula ukudla, nokwenza ngcono impilo yakho.',
    duration: '30 min',
  },
];

export const INITIAL_TESTIMONIALS: PatientTestimonial[] = [
  {
    id: 't-1',
    patientName: 'Nombuso Dlamini',
    roleAndArea: 'Expectant Mother · Clydesdale, Umzimkhulu',
    service: 'Pregnancy Care & Ultrasound Scan',
    dateLabel: 'Visited November 2026',
    quote:
      'During my second trimester I was anxious because I had to travel far for an ultrasound. At Dr MC Zulu Medical Centre in De Bruyn Mall, Dr Zulu walked me through every detail on the scan screen in isiZulu so I understood how my baby was growing.',
    outcome: 'Left with a clear antenatal schedule and peace of mind right here in town.',
  },
  {
    id: 't-2',
    patientName: 'Siyabonga Mkhize',
    roleAndArea: 'Commercial Truck Driver · R56 Corridor',
    service: 'Medical Fitness Forms & PDP',
    dateLabel: 'Visited October 2026',
    quote:
      'Renewing my PDP usually costs me an entire workday waiting in queues. Because the clinic is open on Saturday mornings too, I booked a 09:30 slot, completed my vision and blood pressure screening properly, and had my signed medical fitness certificate ready without missing a haul.',
    outcome: 'Completed certified PDP renewal in under 30 minutes on a weekend.',
  },
  {
    id: 't-3',
    patientName: 'Thandiwe Ndlovu',
    roleAndArea: 'Primary School Educator · Umzimkhulu Town',
    service: 'Acute & Chronic Illness',
    dateLabel: 'Visited September 2026',
    quote:
      'My blood pressure had been unstable for months and previous prescriptions left me dizzy in class. Dr Zulu took time to review my daily routine, adjusted my chronic medication carefully, and followed up two weeks later.',
    outcome: 'Blood pressure stabilised within 4 weeks with zero daytime dizziness.',
  },
  {
    id: 't-4',
    patientName: 'Bongani Khumalo',
    roleAndArea: 'Hardware Store Owner · Ibisi, Umzimkhulu',
    service: 'Bone & Joint Pain Injections',
    dateLabel: 'Visited August 2026',
    quote:
      'Severe knee stiffness made standing in my shop painful every winter. After a careful clinical assessment and joint injection (umjovo wamathambo) with recovery advice, I could walk and work full days comfortably again.',
    outcome: 'Returned to full mobility on his feet within days of treatment.',
  },
  {
    id: 't-5',
    patientName: 'Zanele Shozi',
    roleAndArea: 'Retail Supervisor · De Bruyn Mall',
    service: 'IV Glow Drips & Medical Check-Up',
    dateLabel: 'Visited November 2026',
    quote:
      'The consulting rooms are spotless, calm, and completely private. Before my IV Glow Drip, Dr Zulu checked my vitals and explained every ingredient properly. Truly Udokotela Wabantu — professional and approachable.',
    outcome: 'Noticeably improved energy levels and hydrated, healthy skin.',
  },
];

export function getTimeSlotsForDate(dateStr: string): {
  isWeekend: boolean;
  hoursLabel: string;
  slots: string[];
} {
  if (!dateStr) {
    return {
      isWeekend: false,
      hoursLabel: 'Mon – Fri · 09:00 – 17:00',
      slots: ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'],
    };
  }
  const [year, month, day] = dateStr.split('-').map(Number);
  const dateObj = new Date(year, (month || 1) - 1, day || 1);
  const dayOfWeek = dateObj.getDay();
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

  if (isWeekend) {
    return {
      isWeekend: true,
      hoursLabel: 'Sat – Sun · 09:00 – 13:00',
      slots: ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30'],
    };
  }

  return {
    isWeekend: false,
    hoursLabel: 'Mon – Fri · 09:00 – 17:00',
    slots: [
      '09:00',
      '09:30',
      '10:00',
      '10:30',
      '11:00',
      '11:30',
      '12:00',
      '13:30',
      '14:00',
      '14:30',
      '15:00',
      '15:30',
      '16:00',
      '16:30',
    ],
  };
}

export function getDefaultBookingDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
