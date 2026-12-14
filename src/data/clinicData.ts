import consultationSuiteImg from '../assets/images/clinic_consultation_suite_1797276476454.jpg';
import ultrasoundWellnessImg from '../assets/images/clinic_ultrasound_wellness_1797276474666.jpg';

export interface ClinicService {
  id: string;
  number: string;
  category: 'general' | 'maternal' | 'wellness';
  categoryLabel: string;
  categoryLabelZu: string;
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

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  titleZu?: string;
  caption: string;
  captionZu?: string;
  category: 'official' | 'signage' | 'spaces';
  categoryLabel: string;
  categoryLabelZu?: string;
  sourceLabel: string;
  sourceLabelZu?: string;
  featured?: boolean;
  aspectClass?: string;
  objectPositionClass?: string;
  userUploaded?: boolean;
}

export interface MedicalAidOption {
  id: string;
  number: string;
  name: string;
  nameZu: string;
  shortLabel: string;
  shortLabelZu: string;
  statusLabel: string;
  statusLabelZu: string;
  summary: string;
  summaryZu: string;
  planNote: string;
  planNoteZu: string;
  requirements: string[];
  requirementsZu: string[];
  whatsappMessage: string;
}

export interface BookedAppointment {
  reference: string;
  fullName: string;
  phone: string;
  email: string;
  serviceId: string;
  serviceName: string;
  visitType: string;
  paymentMethod?: string;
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
  doctorFullName: 'Dr. Mncedisi C. Zulu',
  qualifications: 'MBChB (Cuba / UP)',
  mpNumber: 'MP 0963038',
  practiceNumber: 'Practice No. 1230670',
  practiceNumberCode: '1230670',
  phoneDisplay: '063 917 5615',
  phoneHref: 'tel:+27639175615',
  secondaryPhoneDisplay: '079 980 7350',
  secondaryPhoneHref: 'tel:+27799807350',
  whatsappNumber: '27639175615',
  email: 'mncedisizulu@icloud.com',
  addressLine1: 'De Bruyn Mall (Spar), Shop No. 16A',
  addressLine2: 'R56 Main Street, Umzimkhulu, 3297',
  fullAddress: 'De Bruyn Mall (Spar), Shop No. 16A, R56 Main Street, Umzimkhulu, 3297',
  coordinatesDisplay: '-30.2619061, 29.9382086',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=-30.2619061,29.9382086',
  mapsDirectionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=-30.2619061,29.9382086',
  googleBusinessUrl:
    'https://www.google.com/search?q=Dr+MC+Zulu+Medical+Centre+Umzimkhulu',
  googleReviewUrl:
    'https://www.google.com/search?q=Dr+MC+Zulu+Medical+Centre+Umzimkhulu+reviews',
  facebookUrl: 'https://www.facebook.com/people/Dr-Zulu-Medical-Centre/61577443930487/',
  facebookName: 'Dr Zulu Medical Centre',
  hoursWeekday: 'Mon – Fri: 09:00 – 17:00',
  hoursWeekend: 'Sat – Sun: 09:00 – 13:00',
  wayfindingLabel: 'Indawo ka Dokotela',
  signImageSrc: '/assets/aistudio/IMG_20250803_104004_343_1930b22c.jpg',
  doctorPortraitSrc: '/assets/gallery/dr_mc_zulu_portrait.jpg',
  facebookFlyerSrc: '/assets/gallery/facebook_profile.jpg',
};

export const MEDICAL_AID_OPTIONS: MedicalAidOption[] = [
  {
    id: 'discovery-flexicare',
    number: '01',
    name: 'Discovery Health & Flexicare',
    nameZu: 'Discovery Health & Flexicare',
    shortLabel: 'Discovery / Flexicare',
    shortLabelZu: 'Discovery / Flexicare',
    statusLabel: 'Verified Provider Network Listing',
    statusLabelZu: 'Ubhalisiwe oHlwini lwe-Network',
    summary:
      'Dr. Mncedisi C. Zulu (Practice No. 1230670) is listed on Discovery Flexicare and Discovery Health GP provider directories in Umzimkhulu.',
    summaryZu:
      'UDokotela Mncedisi C. Zulu (Practice No. 1230670) ubhalisiwe ohlwini lwodokotela bakwa-Discovery Flexicare ne-Discovery Health eMzimkhulu.',
    planNote:
      'Coverage and co-payments depend on your specific Discovery or Flexicare plan tier (Network vs. Saver/Comprehensive). Reception can verify your benefit status before your consultation.',
    planNoteZu:
      'Ukukhokhelwa kuya ngohlelo lwakho olukhethile lwe-Discovery noma i-Flexicare. Ihhovisi lethu lingakuqinisekisela izinzuzo zakho ngaphambi kokubonana nodokotela.',
    requirements: [
      'South African Smart ID, ID book, or valid passport.',
      'Active Discovery Health or Flexicare digital/physical membership card.',
      'Main member details if booking for a child or registered dependent.',
    ],
    requirementsZu: [
      'Umazisi waseNingizimu Afrika (Smart ID, ID book, noma iphasiphothi).',
      'Ikhadi elisebenzayo le-Discovery Health noma i-Flexicare (eliphathekayo noma ocingweni).',
      'Imininingwane yelungu elikhulu uma ubhukela ingane noma umuntu ongaphansi kwakho.',
    ],
    whatsappMessage:
      'Hello Dr MC Zulu Medical Centre, I am a Discovery Health / Flexicare member and would like to confirm my plan benefits with Practice No. 1230670 before booking.',
  },
  {
    id: 'gems',
    number: '02',
    name: 'GEMS (Government Employees Medical Scheme)',
    nameZu: 'GEMS (Uhlelo Lwezempilo Lwabasebenzi Bakahulumeni)',
    shortLabel: 'GEMS',
    shortLabelZu: 'GEMS',
    statusLabel: 'Verified Provider Network Listing',
    statusLabelZu: 'Ubhalisiwe oHlwini lwe-Network',
    summary:
      'Listed on the GEMS General Practitioner network for Umzimkhulu under Practice No. 1230670 for eligible public service members and families.',
    summaryZu:
      'Ubhalisiwe kunethiwekhi yodokotela be-GEMS eMzimkhulu ngaphansi kwe-Practice No. 1230670 kwamalungu asebenza kuhulumeni nemindeni yawo.',
    planNote:
      'Applicable across GEMS options subject to your plan’s GP nomination and available day-to-day benefits. Please bring your membership number so reception can check nomination rules.',
    planNoteZu:
      'Kusebenza ezinhlelweni ze-GEMS ngokuya ngemigomo yokukhetha udokotela kanye nezinzuzo zosuku nosuku. Sicela uze nenombolo yakho yobulungu ukuze sihlole ehhovisi.',
    requirements: [
      'South African ID or Smart ID card.',
      'GEMS membership card or membership number (and dependent code).',
      'Chronic medication script if attending for a chronic care review.',
    ],
    requirementsZu: [
      'Umazisi waseNingizimu Afrika noma i-Smart ID.',
      'Ikhadi le-GEMS noma inombolo yobulungu (kanye nekhodi yomondliwa).',
      'Incwadi yemithi yezifo ezingelapheki uma uzohlolelwa izifo ezingelapheki.',
    ],
    whatsappMessage:
      'Hello Dr MC Zulu Medical Centre, I am a GEMS member and would like to verify my GP benefit coverage under Practice No. 1230670 before booking.',
  },
  {
    id: 'medshield',
    number: '03',
    name: 'Medshield Medical Scheme',
    nameZu: 'Medshield Medical Scheme',
    shortLabel: 'Medshield',
    shortLabelZu: 'Medshield',
    statusLabel: 'Verified Provider Network Listing',
    statusLabelZu: 'Ubhalisiwe oHlwini lwe-Network',
    summary:
      'Listed on the Medshield GP provider network in Umzimkhulu (Practice No. 1230670) for acute, chronic, maternal, and family consultations.',
    summaryZu:
      'Ubhalisiwe kunethiwekhi yodokotela be-Medshield eMzimkhulu (Practice No. 1230670) ekwelapheni izifo zabantu abadala, abantwana, nabakhulelwe.',
    planNote:
      'Network GP benefits vary by Medshield option. Contact reception via WhatsApp or phone to confirm whether your specific Medshield plan requires pre-nomination.',
    planNoteZu:
      'Izinzuzo zihluka ngohlelo lwakho lwe-Medshield. Xhumana nehhovisi lethu ngo-WhatsApp noma ucingo ukuze siqinisekise imigomo yohlelo lwakho.',
    requirements: [
      'South African ID or valid identification document.',
      'Medshield membership card or digital member profile.',
      'Previous medical reports or antenatal card where relevant.',
    ],
    requirementsZu: [
      'Umazisi waseNingizimu Afrika noma umazisi osemthethweni.',
      'Ikhadi le-Medshield noma imininingwane yobulungu ocingweni.',
      'Imibiko yangaphambilini yezempilo noma ikhadi lokukhulelwa uma kudingeka.',
    ],
    whatsappMessage:
      'Hello Dr MC Zulu Medical Centre, I am a Medshield member and would like to confirm my plan option coverage under Practice No. 1230670.',
  },
  {
    id: 'other-scheme',
    number: '04',
    name: 'Other South African Medical Aids',
    nameZu: 'Amanye Ama-Medical Aid aseNingizimu Afrika',
    shortLabel: 'Other Medical Aid',
    shortLabelZu: 'Enye i-Medical Aid',
    statusLabel: 'Confirm Plan via Reception',
    statusLabelZu: 'Qinisekisa Ehhovisi Lethu',
    summary:
      'Members of Bonitas, Momentum, Polmed, Fedhealth, Bestmed, and other registered South African schemes are welcome to enquire prior to arrival.',
    summaryZu:
      'Amalungu akwa-Bonitas, Momentum, Polmed, Fedhealth, Bestmed, namanye ama-medical aid abhalisiwe amukelekile ukubuza ngaphambi kokufika.',
    planNote:
      'We can check claim eligibility using Practice No. 1230670 or provide an itemised invoice with ICD-10 codes for direct reimbursement from your scheme.',
    planNoteZu:
      'Singakuhlolisela ngokusebenzisa i-Practice No. 1230670 noma sikunikeze i-invoice enezinombolo ze-ICD-10 ukuze uthole imbuyiselo ku-medical aid yakho.',
    requirements: [
      'South African ID and active medical scheme membership card.',
      'Scheme name and specific plan option ready for quick verification.',
      'Any referral letter or employer medical form if applicable.',
    ],
    requirementsZu: [
      'Umazisi waseNingizimu Afrika nekhadi le-medical aid elisebenzayo.',
      'Igama le-medical aid nohlelo olukulo ukuze kuhlolwe ngokushesha.',
      'Incwadi yokudluliselwa noma ifomu lomqashi uma likhona.',
    ],
    whatsappMessage:
      'Hello Dr MC Zulu Medical Centre, I would like to check if my medical aid plan is accepted under Practice No. 1230670.',
  },
  {
    id: 'private-cash',
    number: '05',
    name: 'Private / Cash Patients',
    nameZu: 'Iziguli Ezikhokha Ngokheshi',
    shortLabel: 'Private / Cash',
    shortLabelZu: 'Ukheshi',
    statusLabel: 'Always Welcome · 7 Days a Week',
    statusLabelZu: 'Namukelekile · Izinsuku Eziyisi-7',
    summary:
      'No medical aid required. Walk-in and scheduled private consultations are settled directly at our De Bruyn Mall reception with zero online prepayment.',
    summaryZu:
      'Ayidingeki i-medical aid. Abafikayo nababhukile bakhokha ngqo ehhovisi lethu e-De Bruyn Mall ngaphandle kokukhokha ku-inthanethi.',
    planNote:
      'Reach out on WhatsApp or call reception for current consultation, pregnancy ultrasound scan, IV Glow Drip, or PDP medical fitness fee guidance.',
    planNoteZu:
      'Thumela umlayezo ku-WhatsApp noma ushayele ihhovisi ukuze uthole imininingwane yezindleko zokubonana nodokotela, i-Ultrasound, i-Glow Drip, noma i-PDP.',
    requirements: [
      'South African ID, Smart ID card, or valid passport.',
      'Current medication list or clinic card for follow-up care.',
      'Official PDP or employer fitness forms if requesting certification.',
    ],
    requirementsZu: [
      'Umazisi waseNingizimu Afrika (Smart ID, ID book, noma iphasiphothi).',
      'Uhlu lwemithi oyisebenzisayo noma ikhadi lomtholampilo.',
      'Amafomu asemthethweni e-PDP noma omqashi uma ufuna isitifiketi.',
    ],
    whatsappMessage:
      'Hello Dr MC Zulu Medical Centre, I would like to enquire about private / cash consultation fees before booking my visit.',
  },
];

export const CLINIC_SERVICES: ClinicService[] = [
  {
    id: 'acute-chronic',
    number: '01',
    category: 'general',
    categoryLabel: 'General & Chronic',
    categoryLabelZu: 'Izifo Ezijwayelekile',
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
    categoryLabelZu: 'Izifo Ezijwayelekile',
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
    categoryLabelZu: 'Abomama Nomndeni',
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
    categoryLabelZu: 'Abomama Nomndeni',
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
    categoryLabelZu: 'Izifo Ezijwayelekile',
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
    categoryLabelZu: 'Abomama Nomndeni',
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
    categoryLabelZu: 'Impilo Nokuhlinzwa',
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
    categoryLabelZu: 'Impilo Nokuhlinzwa',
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
    categoryLabelZu: 'Impilo Nokuhlinzwa',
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
    categoryLabelZu: 'Izifo Ezijwayelekile',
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
    categoryLabelZu: 'Impilo Nokuhlinzwa',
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

export const INITIAL_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'fb-official-flyer',
    src: '/assets/gallery/facebook_profile.jpg',
    alt: 'Official Dr MC Zulu Medical Centre Facebook clinic flyer showing Udokotela Wabantu, isiZulu services, contact details, and Dr MC Zulu',
    title: 'Official Clinic Flyer & Service Guide',
    titleZu: 'Ipheshana Elisemthethweni Nezincazelo Zosizo',
    caption:
      'Published directly on the Dr Zulu Medical Centre Facebook page — showcasing Udokotela Wabantu, bilingual isiZulu services (Silapha zonke izifo), operating hours, and Shop 16A contact details.',
    captionZu:
      'Ishicilelwe ngqo ekhasini le-Facebook le-Dr Zulu Medical Centre — ikhombisa uDokotela Wabantu, zonke izinsizakalo zethu (Silapha zonke izifo), amahora okusebenza, nemininingwane ye-Shop 16A.',
    category: 'official',
    categoryLabel: 'Official & Facebook',
    categoryLabelZu: 'Esemthethweni & Facebook',
    sourceLabel: 'Facebook Page',
    sourceLabelZu: 'Ikhasi le-Facebook',
    featured: true,
    aspectClass: 'aspect-[16/11]',
    objectPositionClass: 'object-center',
  },
  {
    id: 'fb-dr-zulu-portrait',
    src: '/assets/gallery/dr_mc_zulu_portrait.jpg',
    alt: 'Portrait of Dr. Mncedisi C. Zulu (Dr MC Zulu) in his white medical coat from the official Facebook page',
    title: 'Dr. Mncedisi C. Zulu — Udokotela Wabantu',
    titleZu: 'UDokotela Mncedisi C. Zulu — Udokotela Wabantu',
    caption:
      'Lead General Practitioner (MBChB Cuba/UP · MP 0963038 · Practice No. 1230670) serving Umzimkhulu and the Harry Gwala District seven days a week.',
    captionZu:
      'Udokotela omkhulu (MBChB Cuba/UP · MP 0963038 · Practice No. 1230670) osebenzela umphakathi waseMzimkhulu nesiFunda saseHarry Gwala izinsuku eziyisi-7 ngeviki.',
    category: 'official',
    categoryLabel: 'Official & Facebook',
    categoryLabelZu: 'Esemthethweni & Facebook',
    sourceLabel: 'Facebook Page',
    sourceLabelZu: 'Ikhasi le-Facebook',
    aspectClass: 'aspect-[4/4]',
    objectPositionClass: 'object-top',
  },
  {
    id: 'mall-standing-sign',
    src: '/assets/aistudio/IMG_20250803_104004_343_1930b22c.jpg',
    alt: 'Dr MC Zulu Medical Centre standing wayfinding sign inside De Bruyn Mall (Spar), Umzimkhulu',
    title: 'De Bruyn Mall Wayfinding Sign',
    titleZu: 'Uphawu Lwendlela e-De Bruyn Mall',
    caption:
      'Our signature navy-and-teal standing sign inside the De Bruyn Mall (Spar) corridor guiding visitors directly to Indawo ka Dokotela at Shop No. 16A.',
    captionZu:
      'Uphawu lwethu olukhomba indlela ngaphakathi e-De Bruyn Mall (Spar) oluqondisa iziguli ngqo eNdawo ka Dokotela ku-Shop No. 16A.',
    category: 'signage',
    categoryLabel: 'Signage & Mall',
    categoryLabelZu: 'Izimpawu & E-Mall',
    sourceLabel: 'De Bruyn Mall, Umzimkhulu',
    sourceLabelZu: 'De Bruyn Mall, Umzimkhulu',
    aspectClass: 'aspect-[4/3]',
    objectPositionClass: 'object-center',
  },
  {
    id: 'clinic-wall-banner',
    src: '/assets/aistudio/IMG_20260331_093111_952_c2f96150.jpg',
    alt: 'Dr MC Zulu Medical Centre mounted wall banner displaying clinical services, HPCSA MP 0963038, and contact phone 063 917 5615',
    title: 'Clinic Entrance Services Banner',
    titleZu: 'Ibhena Yezinsizakalo Emnyango Womtholampilo',
    caption:
      'Mounted clinic wall directory outside Shop 16A listing acute and chronic care, medical check-ups, IV glow drips, family planning, minor surgery, and PDP fitness forms.',
    captionZu:
      'Ibhena elisemnyango we-Shop 16A elikhombisa zonke izinsizakalo zethu ezibandakanya izifo zabantu abadala, ukuhlolwa kwempilo, i-Glow drip, ukuhlela umndeni, ukusoka, nama-PDP.',
    category: 'signage',
    categoryLabel: 'Signage & Mall',
    categoryLabelZu: 'Izimpawu & E-Mall',
    sourceLabel: 'Shop No. 16A',
    sourceLabelZu: 'Shop No. 16A',
    aspectClass: 'aspect-[4/3]',
    objectPositionClass: 'object-center',
  },
  {
    id: 'care-ultrasound-suite',
    src: ultrasoundWellnessImg,
    alt: 'Serene antenatal ultrasound and medical diagnostic room with modern ultrasound scanner and muted teal examination bed',
    title: 'Antenatal Ultrasound & Diagnostic Care',
    titleZu: 'Igumbi le-Ultrasound Yokukhulelwa Nokuhlolwa',
    caption:
      'Dedicated private screening environment for pregnancy ultrasound scans (Ultrasound Scan sokukhulelwa), maternal check-ups, and calm patient consultations.',
    captionZu:
      'Igumbi eliyimfihlo elizolile le-Ultrasound Scan sokukhulelwa, ukunakekelwa kwabomama abakhulelwe, nokuhlolwa kweziguli.',
    category: 'spaces',
    categoryLabel: 'Care Spaces',
    categoryLabelZu: 'Izigumbi Zokwelapha',
    sourceLabel: 'Clinical Environment Preview',
    sourceLabelZu: 'Umfanekiso Wegumbi Lokwelapha',
    aspectClass: 'aspect-[4/3]',
    objectPositionClass: 'object-center',
  },
  {
    id: 'care-consultation-suite',
    src: consultationSuiteImg,
    alt: 'Modern bright general practitioner consultation room with examination couch, stethoscope, and blood pressure monitor',
    title: 'Private Family Consultation Suite',
    titleZu: 'Igumbi Eliyimfihlo Lokubonana Nodokotela',
    caption:
      'Calm, hygienic clinical environment designed for confidential adult and pediatric consultations, chronic disease management, and medical fitness examinations.',
    captionZu:
      'Indawo ehlanzekile nezolile yokubonana nodokotela ngokuyimfihlo kubantu abadala, abantwana, izifo ezingelapheki, kanye nokuhlolwa kwe-PDP.',
    category: 'spaces',
    categoryLabel: 'Care Spaces',
    categoryLabelZu: 'Izigumbi Zokwelapha',
    sourceLabel: 'Clinical Environment Preview',
    sourceLabelZu: 'Umfanekiso Wegumbi Lokwelapha',
    aspectClass: 'aspect-[4/3]',
    objectPositionClass: 'object-center',
  },
];

export function getDefaultBookingDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
