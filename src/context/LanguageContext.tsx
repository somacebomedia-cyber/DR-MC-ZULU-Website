import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type AppLanguage = 'en' | 'zu';

const LANGUAGE_STORAGE_KEY = 'drmczulu_lang_v1';

export const UI_COPY = {
  en: {
    nav: {
      services: 'Services',
      about: 'About',
      gallery: 'Gallery',
      medicalAid: 'Medical Aid',
      visitUs: 'Visit Us',
      bookAppointment: 'Book Appointment',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      switchToZu: 'Switch language to isiZulu',
      switchToEn: 'Switch language to English',
    },
    mobileNav: {
      home: 'Home',
      services: 'Services',
      book: 'Book',
      visit: 'Visit',
      call: 'Call',
      ariaLabel: 'Mobile quick navigation',
    },
    hero: {
      locationKicker: 'Umzimkhulu, KwaZulu-Natal',
      openDays: 'Open 7 Days',
      tagline: 'Your Health, Our Priority!',
      introBody:
        'At Dr MC Zulu Medical Centre, we put your health and wellbeing first. Conveniently located inside De Bruyn Mall (Spar), Shop No. 16A on the R56 Main Street — delivering trusted family care, ultrasound scans, chronic disease management, IV Glow Drips, and same-day PDP medical fitness assessments.',
      sculptSummary:
        'Trusted family healthcare at De Bruyn Mall (Spar), Shop 16A — general consultations, pregnancy ultrasound scans, IV Glow Drips, and same-day PDP fitness assessments.',
      bookCta: 'Book an Appointment',
      callCtaPrefix: 'Call',
      sculptHint: 'Move across the sculpture',
      sculptHintTouch: 'Touch the sculpture',
      sculptureAlt: 'Interactive teal and navy sculptural wave representing vitality and family care at Dr MC Zulu Medical Centre',
      posterHeading: 'Medical Services',
      posterCallPrefix: 'Call:',
      posterServices: [
        'Acute & Chronic Illness',
        'Family Planning',
        'Medical Check-Up',
        'HIV Counselling & Testing',
        'IV Glow Drips',
        'Minor Surgical Procedures',
        'Pregnancy Ultrasound',
        'Medical Fitness & PDP',
      ],
      stripHp: 'HPCSA Registered Practitioner',
      stripPractice: 'Accredited Practice Number',
      stripWeekday: 'Monday to Friday Consultations',
      stripWeekend: 'Saturday & Sunday Care',
    },
    services: {
      kicker: 'Clinical Care · De Bruyn Mall, Umzimkhulu',
      headingSerif: 'Medical Services',
      headingSans: 'Silapha zonke izifo.',
      intro:
        'Every service displayed on our clinic signage and community flyers is performed on-site by Dr MC Zulu in a private, calm, and hygienic clinical setting.',
      tabs: {
        all: 'All Services',
        general: 'General & Chronic',
        maternal: 'Maternal & Family',
        wellness: 'Wellness & Procedures',
      },
      showingPrefix: 'Showing',
      showingMiddle: 'of',
      showingSuffix: 'services',
      bookService: 'Book this service',
    },
    about: {
      kicker: 'About the Practice · Umzimkhulu Community Care',
      heading: 'Your Health, Our Priority.',
      bioParagraph:
        'At Dr MC Zulu Medical Centre, we put your health and wellbeing first. Trained through the Cuba–University of Pretoria medical programme (MBChB), Dr. Mncedisi C. Zulu brings people-centred preventative medicine and thorough clinical diagnostics to families across Umzimkhulu and the Harry Gwala District.',
      commitments: [
        {
          title: 'Bilingual Clarity',
          body: 'Consultations conducted comfortably in isiZulu or English so every diagnosis and prescription is clearly understood.',
        },
        {
          title: 'On-Site Diagnostics',
          body: 'Pregnancy ultrasound scans, rapid testing, minor procedures, and PDP assessments completed without leaving town.',
        },
        {
          title: 'Weekend Access',
          body: 'Open Saturday and Sunday mornings until 13:00 for working families, travellers, and urgent weekend care.',
        },
      ],
      credentials: [
        {
          label: 'Practitioner',
          detail: 'General Medical Practitioner · Dr MC Zulu (Udokotela Wabantu)',
        },
        {
          label: 'Qualification',
          detail: 'Medical training in Cuba & University of Pretoria',
        },
        {
          label: 'HPCSA Number',
          detail: 'Health Professions Council of South Africa',
        },
        {
          label: 'Practice Number',
          detail: 'Registered Independent Medical Practice',
        },
        {
          label: 'Operating Schedule',
          value: '7 Days a Week',
          detail: 'Mon–Fri 09:00–17:00 · Sat–Sun 09:00–13:00',
        },
      ],
    },
    gallery: {
      kicker: 'Clinic Gallery · Facebook, De Bruyn Mall & Care Spaces',
      heading: 'Inside Dr MC Zulu Medical Centre.',
      intro:
        'Official imagery from our Facebook page, De Bruyn Mall wayfinding signage, and private clinical care spaces. Click any image to view full screen, or add more clinic photos directly from your device.',
      addPhotos: 'Add Clinic Photos',
      moreOnFacebook: 'More on Facebook',
      tabs: {
        all: 'All Photos',
        official: 'Official & Facebook',
        signage: 'Signage & Mall',
        spaces: 'Care Spaces',
      },
      showingPrefix: 'Showing',
      showingMiddle: 'of',
      showingSuffix: 'photos',
      removePhoto: 'Remove Photo',
      visitFacebook: 'Visit Facebook Page',
      uploadedOne: 'Added 1 photo to the gallery.',
      uploadedMany: (count: number) => `Added ${count} photos to the gallery.`,
      invalidFileError: 'Please select valid image files (JPG, PNG, or WebP).',
      processError: 'One of the selected images could not be processed.',
      storageError: 'Photo displayed for this session, but browser storage is full.',
    },
    medicalAid: {
      kicker: 'Medical Aid Networks & Private Care',
      heading: 'Medical aids & cash visits welcomed.',
      intro:
        'Dr. Mncedisi C. Zulu is listed on leading South African GP provider networks in Umzimkhulu. Select your scheme below to check requirements or confirm your specific plan option with reception.',
      claimRefLabel: 'Practice Reference for Claims',
      whatToBringPrefix: 'What to Bring for',
      bookWithPrefix: 'Book with',
      verifyWhatsApp: 'Verify Plan on WhatsApp',
    },
    testimonials: {
      kicker: 'Patient Voices · Umzimkhulu & Harry Gwala District',
      heading: 'Trusted across our community.',
      intro:
        'Real experiences from local families, expectant mothers, and commercial drivers who visit Dr MC Zulu Medical Centre at De Bruyn Mall.',
      reviewOnGoogle: 'Review on Google',
      shareExperience: 'Share Your Experience',
      closeForm: 'Close Form',
      submittedNotice:
        'Thank you for sharing your experience. Your patient testimonial is now displayed below.',
      formTitle: 'Add a Patient Testimonial',
      formSubtitle:
        'Share how your consultation at Dr MC Zulu Medical Centre helped you or your family.',
      fullNameLabel: 'Full Name',
      areaLabel: 'Neighbourhood / Town',
      serviceLabel: 'Service Received',
      experienceLabel: 'Your Experience',
      experiencePlaceholder:
        'Describe your consultation, the care you received, and the outcome...',
      cancel: 'Cancel',
      publish: 'Publish Testimonial',
      outcomeLabel: 'Outcome:',
      nameError: 'Please enter your full name.',
      quoteError: 'Please share at least a brief sentence about your visit (20+ characters).',
    },
    booking: {
      kicker: 'Appointments · Walk-Ins & Scheduled Visits Welcome',
      heading: 'Book your consultation.',
      intro:
        'Reserve a dedicated time slot at De Bruyn Mall, Shop No. 16A. Time slots automatically adjust to our weekday and weekend consultation hours.',
      consultingHours: 'Consulting Hours',
      monFri: 'Monday – Friday',
      satSun: 'Saturday – Sunday',
      primaryLine: 'Primary Reception Line',
      altLine: 'Alternative Practice Line',
      clinicEmail: 'Clinic Email',
      whatToBring: 'What to Bring',
      bringItems: [
        'South African ID book, Smart ID card, or valid passport.',
        'Current chronic medication list, clinic card, or antenatal booklet.',
        'Official PDP / employer medical fitness forms if applying for certification.',
      ],
      savedRequests: 'Your Saved Requests',
      savedSuffix: 'saved',
      slipSaved: 'Appointment Slip Saved',
      requestConfirmed: 'Request Confirmed',
      referenceLabel: 'Reference',
      slipBanner:
        "Send your slip via WhatsApp or Email below to alert Dr MC Zulu's reception immediately.",
      patientLabel: 'Patient',
      contactNumberLabel: 'Contact Number',
      serviceLabel: 'Service',
      paymentLabel: 'Medical Aid / Payment',
      dateTimeLabel: 'Date & Time',
      locationLabel: 'Location',
      notesLabel: 'Notes',
      confirmWhatsApp: 'Confirm via WhatsApp',
      emailClinic: 'Email to Clinic',
      bookAnother: 'Book Another Visit',
      patientFullName: 'Patient Full Name *',
      mobilePhone: 'Mobile / WhatsApp Number *',
      medicalService: 'Medical Service *',
      paymentMethod: 'Medical Aid / Payment Method *',
      emailOptional: 'Email Address (Optional)',
      visitTypeLabel: 'Visit Type',
      visitTypes: [
        'In-Person Consultation',
        'Follow-Up Visit',
        'PDP / Medical Fitness Form',
      ],
      preferredDate: 'Preferred Date *',
      selectTimeSlot: 'Select Available Time Slot *',
      notesFieldLabel: 'Brief Reason for Visit or Notes (Optional)',
      notesPlaceholder:
        'e.g. Second-trimester pregnancy scan, PDP renewal form, or child fever...',
      noOnlinePayment:
        'No payment is charged online. Consultation fees are settled at reception.',
      confirmSubmit: 'Confirm Appointment Request',
      hoursWeekdayShort: 'Mon – Fri · 09:00 – 17:00',
      hoursWeekendShort: 'Sat – Sun · 09:00 – 13:00',
      errors: {
        name: 'Please enter the patient’s full name.',
        phone: 'Please enter a valid 10-digit South African phone number (e.g. 063 917 5615).',
        email: 'Please enter a valid email address or leave the email field blank.',
        date: 'Please choose today or an upcoming appointment date.',
        slot: 'Please select a preferred consultation time slot.',
      },
    },
    location: {
      kicker: 'Directions, Google Business & Facebook · R56 Main Street',
      heading: 'Find us at De Bruyn Mall.',
      copyGps: 'Copy GPS',
      gpsCopied: 'GPS Copied',
      step1Label: '01. Arrival',
      step1Body:
        'Turn into De Bruyn Mall directly off the R56 Main Street in central Umzimkhulu, at the Spar shopping complex with convenient on-site parking.',
      step2Label: '02. Inside the Mall',
      step2Body:
        'Follow our white-and-teal standing sign with the blue heart emblem inside the mall walkway straight to Shop No. 16A.',
      onlineProfiles: 'Official Online Profiles',
      facebookTitle: 'Official Facebook Page',
      facebookDesc:
        'Follow Dr Zulu Medical Centre on Facebook for clinic announcements, wellness campaigns, and community health updates.',
      googleTitle: 'Google Business Listing',
      googleDesc:
        'View Dr MC Zulu Medical Centre (Udokotela Wabantu) on Google Search, check holiday hours, or post a patient review.',
      mapsDirections: 'Get Google Maps Directions',
      copyAddress: 'Copy Address',
      addressCopied: 'Address Copied',
      signCaption: 'Look for this sign inside De Bruyn Mall (Spar)',
    },
    footer: {
      facebookPage: 'Facebook Page',
      googleProfile: 'Google Business Profile',
      leaveReview: 'Leave a Google Review',
      quickLinks: 'Quick Links',
      contactHours: 'Contact & Hours',
      callUsOn: 'Call us on:',
      emailLabel: 'Email:',
      rights: 'All rights reserved.',
      designedBy: 'Designed by',
      links: {
        services: 'Medical Services',
        gallery: 'Clinic Gallery',
        medicalAid: 'Medical Aid & Cash Care',
        about: 'About Dr. Mncedisi C. Zulu',
        testimonials: 'Patient Testimonials',
        book: 'Book an Appointment',
        visit: 'Visit De Bruyn Mall',
      },
    },
  },
  zu: {
    nav: {
      services: 'Izinsizakalo',
      about: 'Mayelana Nathi',
      gallery: 'Izithombe',
      medicalAid: 'I-Medical Aid',
      visitUs: 'Sivakashele',
      bookAppointment: 'Bhuka Manje',
      openMenu: 'Vula imenyu',
      closeMenu: 'Vala imenyu',
      switchToZu: 'Shintshela esiZulwini',
      switchToEn: 'Shintshela esiNgisini',
    },
    mobileNav: {
      home: 'Ekhaya',
      services: 'Izinsizakalo',
      book: 'Bhuka',
      visit: 'Indawo',
      call: 'Shaya',
      ariaLabel: 'Ukuzulazula okusheshayo kweselula',
    },
    hero: {
      locationKicker: 'Emzimkhulu, KwaZulu-Natal',
      openDays: 'Sivula Izinsuku Eziyisi-7',
      tagline: 'Impilo Yakho Iyona Eza Kuqala!',
      introBody:
        'KwaDokotela MC ZULU MEDICAL CENTRE, sibeka impilo yakho nenhlalakahle yakho phambili. Sitholakala kalula ngaphakathi e-De Bruyn Mall (Spar), Shop No. 16A ku-R56 Main Street — sinikeza ukunakekelwa komndeni, i-Ultrasound Scan sokukhulelwa, ukwelashwa kwezifo ezingelapheki, iDrip yeskhumba (Glow drip), kanye namafomu e-PDP ngosuku olufanayo.',
      sculptSummary:
        'Ukunakekelwa kwezempilo okuthembekile e-De Bruyn Mall (Spar), Shop 16A — ukubonana nodokotela, i-Ultrasound yokukhulelwa, i-Glow drip, nama-PDP ngosuku olufanayo.',
      bookCta: 'Bhuka Ukubonana Nodokotela',
      callCtaPrefix: 'Shaya',
      sculptHint: 'Hambisa phezu komfanekiso',
      sculptHintTouch: 'Thinta umfanekiso',
      sculptureAlt: 'Umfanekiso onyakazayo oluhlaza nokwesibhakabhaka omele impilo nokunakekelwa kwaDokotela MC Zulu Medical Centre',
      posterHeading: 'Izinsizakalo Zezokwelapha',
      posterCallPrefix: 'Shaya:',
      posterServices: [
        'Izifo zabantu abadala',
        'Ukuhlela / Implant removal',
        'Ukuhlolwa kwempilo jikelele',
        'Ukwelulekwa nokuhlolwa kweHIV',
        'iDrip yeskhumba (Glow drip)',
        'Ukusoka nokuhlinzwa okuncane',
        'Ultrasound Scan sokukhulelwa',
        'PDP / Medical fitness',
      ],
      stripHp: 'Udokotela Obhaliswe ku-HPCSA',
      stripPractice: 'Inombolo Yokusebenza Ebhalisiwe',
      stripWeekday: 'NgoMsombuluko kuya kuLwesihlanu',
      stripWeekend: 'NgoMgqibelo nangeSonto',
    },
    services: {
      kicker: 'Ukunakekelwa Kwezempilo · De Bruyn Mall, Umzimkhulu',
      headingSerif: 'Izinsizakalo Zezokwelapha',
      headingSans: 'Silapha zonke izifo.',
      intro:
        'Zonke izinsizakalo ezikhonjiswa ezimpawini zethu zomtholampilo zihlinzekwa khona lapha nguDokotela MC Zulu endaweni eyimfihlo, ezolile, nehlanzekile.',
      tabs: {
        all: 'Zonke Izinsizakalo',
        general: 'Izifo Ezijwayelekile',
        maternal: 'Abomama Nomndeni',
        wellness: 'Impilo Nokuhlinzwa',
      },
      showingPrefix: 'Kukhonjiswa',
      showingMiddle: 'kweziyi-',
      showingSuffix: 'izinsizakalo',
      bookService: 'Bhuka lolu sizo',
    },
    about: {
      kicker: 'Mayelana Nomtholampilo · Ukunakekelwa Komphakathi WaseMzimkhulu',
      heading: 'Impilo Yakho, Iyona Eza Kuqala.',
      bioParagraph:
        'Eqeqeshwe ngohlelo lwezokwelapha lwe-Cuba neNyuvesi yasePitoli (MBChB), uDokotela Mncedisi C. Zulu uletha ukwelashwa okuqikelela umuntu kanye nokuhlolwa okuphelele kwemindeni yaseMzimkhulu nasesiFundeni saseHarry Gwala.',
      commitments: [
        {
          title: 'Ukukhulumisana Okucacile',
          body: 'Ukubonana nodokotela kwenziwa ngokukhululeka ngesiZulu noma ngesiNgisi ukuze uqonde kahle ukuxilongwa nemithi yakho.',
        },
        {
          title: 'Ukuhlolwa Khona Lapha',
          body: 'I-Ultrasound Scan sokukhulelwa, ukuhlolwa okusheshayo, ukuhlinzwa okuncane, kanye nama-PDP kwenziwa khona edolobheni.',
        },
        {
          title: 'Sivula Nangempelasonto',
          body: 'Sivula ngoMgqibelo nangeSonto ekuseni kuze kube ngu-13:00 ukuze sisize abasebenzayo, abahambi, nezimo eziphuthumayo.',
        },
      ],
      credentials: [
        {
          label: 'Udokotela',
          detail: 'Udokotela Owelapha Zonke Izifo · Dr MC Zulu (Udokotela Wabantu)',
        },
        {
          label: 'Iziqu Zezokwelapha',
          detail: 'Uqeqesho lwezokwelapha e-Cuba naseNyuvesi yasePitoli',
        },
        {
          label: 'Inombolo ye-HPCSA',
          detail: 'UMkhandlu Wezisebenzi Zezempilo eNingizimu Afrika',
        },
        {
          label: 'Inombolo Yomtholampilo',
          detail: 'Umtholampilo Ozimele Obhalisiwe',
        },
        {
          label: 'Izinsuku Zokusebenza',
          value: 'Izinsuku Eziyisi-7 Ngeviki',
          detail: 'Msomb–Lwesihl 09:00–17:00 · Mgqib–Sonto 09:00–13:00',
        },
      ],
    },
    gallery: {
      kicker: 'Izithombe Zomtholampilo · Facebook, De Bruyn Mall Nezigumbi Zokwelapha',
      heading: 'Ngaphakathi kwaDokotela MC Zulu Medical Centre.',
      intro:
        'Izithombe ezisemthethweni ezivela ekhasini lethu le-Facebook, izimpawu ze-De Bruyn Mall, kanye nezigumbi zokwelapha. Chofoza noma yisiphi isithombe ukuze usibuke sisikhulu, noma engeza ezinye izithombe zomtholampilo.',
      addPhotos: 'Engeza Izithombe',
      moreOnFacebook: 'Okuningi ku-Facebook',
      tabs: {
        all: 'Zonke Izithombe',
        official: 'Esemthethweni & Facebook',
        signage: 'Izimpawu & E-Mall',
        spaces: 'Izigumbi Zokwelapha',
      },
      showingPrefix: 'Kukhonjiswa',
      showingMiddle: 'kwezingu-',
      showingSuffix: 'izithombe',
      removePhoto: 'Susa Isithombe',
      visitFacebook: 'Vakashela Ikhasi le-Facebook',
      uploadedOne: 'Kungezwe isithombe esi-1 kugalari.',
      uploadedMany: (count: number) => `Kungezwe izithombe ezi-${count} kugalari.`,
      invalidFileError: 'Sicela ukhethe amafayela ezithombe avumelekile (JPG, PNG, noma WebP).',
      processError: 'Esinye sezithombe ezikhethiwe asikwazanga ukucutshungulwa.',
      storageError: 'Isithombe siyabonakala manje, kodwa indawo yokugcina kusiphequluli igcwele.',
    },
    medicalAid: {
      kicker: 'Ama-Medical Aid Nokukhokha Ngokheshi',
      heading: 'Samukela ama-medical aid nokheshi.',
      intro:
        'UDokotela Mncedisi C. Zulu ubhalisiwe ezinhlelweni ezinkulu zama-medical aid eNingizimu Afrika eMzimkhulu. Khetha uhlelo lwakho ngezansi ukuze ubone okudingekayo noma uqinisekise nehhovisi lethu.',
      claimRefLabel: 'Inombolo Yamaclaim Yomtholampilo',
      whatToBringPrefix: 'Okumele Ukulethe ku-',
      bookWithPrefix: 'Bhuka nge-',
      verifyWhatsApp: 'Qinisekisa ngo-WhatsApp',
    },
    testimonials: {
      kicker: 'Amazwi Eziguli · Umzimkhulu NesiFunda saseHarry Gwala',
      heading: 'Sethenjwa umphakathi wethu wonke.',
      intro:
        'Ubufakazi bangempela obuvela emindenini yendawo, omama abakhulelwe, nabashayeli abavakashela kwaDokotela MC Zulu Medical Centre e-De Bruyn Mall.',
      reviewOnGoogle: 'Bhala ku-Google',
      shareExperience: 'Yabelana Ngolwazi Lwakho',
      closeForm: 'Vala Ifomu',
      submittedNotice:
        'Siyabonga ngokwabelana ngolwazi lwakho. Ubufakazi bakho sebuyabonakala ngezansi.',
      formTitle: 'Engeza Ubufakazi Besiguli',
      formSubtitle:
        'Sitshele ukuthi ukubonana noDokotela MC Zulu kukusize kanjani wena noma umndeni wakho.',
      fullNameLabel: 'Igama Nesibongo',
      areaLabel: 'Indawo / Idolobha',
      serviceLabel: 'Usizo Olutholile',
      experienceLabel: 'Ulwazi Lwakho',
      experiencePlaceholder:
        'Chaza ukubonana kwakho nodokotela, ukunakekelwa okutholile, nemiphumela...',
      cancel: 'Khansela',
      publish: 'Shicilela Ubufakazi',
      outcomeLabel: 'Umphumela:',
      nameError: 'Sicela ufake igama lakho nesibongo.',
      quoteError: 'Sicela ubhale okungenani umusho omfushane ngokuvakasha kwakho (izinhlamvu ezingu-20+).',
    },
    booking: {
      kicker: 'Ukubhuka · Samukela Abafikayo Nabanokubhuka',
      heading: 'Bhuka ukubonana nodokotela.',
      intro:
        'Zibekele isikhathi sakho e-De Bruyn Mall, Shop No. 16A. Izikhathi zizishintshela ngokwazo phakathi kwamasonto nempelasonto.',
      consultingHours: 'Amahora Okusebenza',
      monFri: 'NgoMsombuluko – NgoLwesihlanu',
      satSun: 'NgoMgqibelo – NgeSonto',
      primaryLine: 'Ucingo Olukhulu Lwehhovisi',
      altLine: 'Enye Inombolo Yomtholampilo',
      clinicEmail: 'I-imeyili Yomtholampilo',
      whatToBring: 'Okumele Ukulethe',
      bringItems: [
        'Umazisi waseNingizimu Afrika (ID book, Smart ID, noma iphasiphothi).',
        'Uhlu lwemithi yezifo ezingelapheki, ikhadi lomtholampilo, noma incwadi yokukhulelwa.',
        'Amafomu asemthethweni e-PDP noma omqashi uma ufuna isitifiketi sempilo.',
      ],
      savedRequests: 'Izicelo Zakho Ezigciniwe',
      savedSuffix: 'ezigciniwe',
      slipSaved: 'Isicelo Sokubhuka Sigciniwe',
      requestConfirmed: 'Isicelo Siqinisekisiwe',
      referenceLabel: 'Inombolo Yesicelo',
      slipBanner:
        'Thumela isiliphu sakho ngo-WhatsApp noma nge-imeyili ngezansi ukuze ihhovisi likaDokotela MC Zulu lazi ngokushesha.',
      patientLabel: 'Isiguli',
      contactNumberLabel: 'Inombolo Yocingo',
      serviceLabel: 'Usizo Olukhethiwe',
      paymentLabel: 'I-Medical Aid / Ukukhokha',
      dateTimeLabel: 'Usuku Nesikhathi',
      locationLabel: 'Indawo',
      notesLabel: 'Amanothi',
      confirmWhatsApp: 'Qinisekisa ngo-WhatsApp',
      emailClinic: 'Thumela nge-Imeyili',
      bookAnother: 'Bhuka Okunye Ukuvakasha',
      patientFullName: 'Igama Nesibongo Sesiguli *',
      mobilePhone: 'Inombolo Yeselula / WhatsApp *',
      medicalService: 'Usizo Lwezokwelapha *',
      paymentMethod: 'I-Medical Aid / Indlela Yokukhokha *',
      emailOptional: 'Ikheli le-Imeyili (Akuphoqelekile)',
      visitTypeLabel: 'Uhlobo Lokuza',
      visitTypes: [
        'Ukubonana Nodokotela',
        'Ukubuyela Ukuzohlolwa',
        'Ifomu le-PDP / Medical Fitness',
      ],
      preferredDate: 'Usuku Olukhethayo *',
      selectTimeSlot: 'Khetha Isikhathi Esikhona *',
      notesFieldLabel: 'Isizathu Esifushane Sokuza (Akuphoqelekile)',
      notesPlaceholder:
        'isib. I-Ultrasound yokukhulelwa, ukuvuselela i-PDP, noma umkhuhlane wengane...',
      noOnlinePayment:
        'Akukho mali ekhokhwa ku-inthanethi. Izindleko zokwelashwa zikhokhelwa ehhovisi.',
      confirmSubmit: 'Qinisekisa Isicelo Sokubhuka',
      hoursWeekdayShort: 'Msomb – Lwesihl · 09:00 – 17:00',
      hoursWeekendShort: 'Mgqib – Sonto · 09:00 – 13:00',
      errors: {
        name: 'Sicela ufake igama nesibongo sesiguli.',
        phone: 'Sicela ufake inombolo yocingo yaseNingizimu Afrika enezinombolo eziyi-10 (isib. 063 917 5615).',
        email: 'Sicela ufake i-imeyili evumelekile noma uyishiye ingenalutho.',
        date: 'Sicela ukhethe namuhla noma usuku oluzayo.',
        slot: 'Sicela ukhethe isikhathi sokubonana nodokotela.',
      },
    },
    location: {
      kicker: 'Izinkomba, Google Business & Facebook · R56 Main Street',
      heading: 'Sithole e-De Bruyn Mall.',
      copyGps: 'Kopisha i-GPS',
      gpsCopied: 'I-GPS Ikopishiwe',
      step1Label: '01. Ukufika',
      step1Body:
        'Ngena e-De Bruyn Mall ngqo usuka ku-R56 Main Street maphakathi neMzimkhulu, esikhungweni sezitolo sakwa-Spar esinendawo yokupaka ekahle.',
      step2Label: '02. Ngaphakathi e-Mall',
      step2Body:
        'Landela uphawu lwethu olumhlophe noluluhlaza okwesibhakabhaka olunophawu lwenhliziyo ngaphakathi e-mall uze ufike ku-Shop No. 16A.',
      onlineProfiles: 'Amakhasi Asemthethweni Ku-inthanethi',
      facebookTitle: 'Ikhasi Elisemthethweni le-Facebook',
      facebookDesc:
        'Landela i-Dr Zulu Medical Centre ku-Facebook ukuze uthole izimemezelo zomtholampilo, imikhankaso yezempilo, nezindaba zomphakathi.',
      googleTitle: 'Uhlu lwe-Google Business',
      googleDesc:
        'Buka i-Dr MC Zulu Medical Centre (Udokotela Wabantu) ku-Google Search, uhlole amahora amaholide, noma ushiye umbono wesiguli.',
      mapsDirections: 'Thola Izinkomba ku-Google Maps',
      copyAddress: 'Kopisha Ikheli',
      addressCopied: 'Ikheli Likopishiwe',
      signCaption: 'Bheka lolu phawu ngaphakathi e-De Bruyn Mall (Spar)',
    },
    footer: {
      facebookPage: 'Ikhasi le-Facebook',
      googleProfile: 'I-Google Business Profile',
      leaveReview: 'Shiya Umbono ku-Google',
      quickLinks: 'Izixhumanisi Ezisheshayo',
      contactHours: 'Xhumana Nathi Namahora',
      callUsOn: 'Sishayele ku:',
      emailLabel: 'I-imeyili:',
      rights: 'Wonke amalungelo agodliwe.',
      designedBy: 'Yakhiwe yi-',
      links: {
        services: 'Izinsizakalo Zezokwelapha',
        gallery: 'Izithombe Zomtholampilo',
        medicalAid: 'I-Medical Aid Nokheshi',
        about: 'Mayelana noDkt. Mncedisi C. Zulu',
        testimonials: 'Amazwi Eziguli',
        book: 'Bhuka Ukubonana Nodokotela',
        visit: 'Vakashela e-De Bruyn Mall',
      },
    },
  },
} as const;

interface LanguageContextValue {
  language: AppLanguage;
  isZulu: boolean;
  setLanguage: (lang: AppLanguage) => void;
  toggleLanguage: () => void;
  t: (typeof UI_COPY)[AppLanguage];
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<AppLanguage>(() => {
    try {
      const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (saved === 'en' || saved === 'zu') {
        return saved;
      }
    } catch {
      // Ignore storage read issues
    }
    return 'en';
  });

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage write issues
    }
  }, [language]);

  const setLanguage = (lang: AppLanguage) => {
    setLanguageState(lang);
  };

  const toggleLanguage = () => {
    setLanguageState((prev) => (prev === 'en' ? 'zu' : 'en'));
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        isZulu: language === 'zu',
        setLanguage,
        toggleLanguage,
        t: UI_COPY[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
