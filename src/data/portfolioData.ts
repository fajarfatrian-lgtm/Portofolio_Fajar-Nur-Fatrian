export type Language = 'id' | 'en';

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: Record<Language, string>;
  domain: Record<Language, string>;
  responsibilities: Record<Language, string[]>;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: Record<Language, string>;
  items: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: Record<Language, string>;
  period: string;
  gpa?: string;
  highlight?: Record<Language, string>;
}

export interface CertificationItem {
  id: string;
  title: string;
  focus: Record<Language, string>;
  iconKey: 'office' | 'tech' | 'network' | 'database' | 'language' | 'hr' | 'talent';
  category?: 'hr' | 'it' | 'academic';
  issuer?: string;
  issuedDate?: string;
  credentialId?: string;
  imagePath?: string;
  pdfPath?: string;
}

export const PROFILE_CONFIG = {
  fullName: 'Fajar Nur’Fatrian, S.Kom.',
  shortName: 'Fajar Nur’Fatrian',
  monogram: 'FN',
  professionalTitle:
    'Human Resource Professional | Information Technology Enthusiast | Digital Transformation Advocate',
  tagline: 'Bridging People, Technology, and Business Excellence.',
  location: 'Bandung, Indonesia',
  email: 'nurfatrianfajar@gmail.com',
  phoneDisplay: '0818101997',
  whatsappUrl: 'https://wa.me/62818101997',
  cvPdfPath: '/assets/aistudio/CV_-_Fajar_Nur_Fatiran_-_2026_3ccd981d.pdf',
  cvFirebaseStoragePath: 'cv/CV_Fajar_Nur_Fatrian_2026.pdf',
  cvDownloadName: 'CV_Fajar_Nur_Fatrian_2026.pdf',
  profilePhotoPath: '/assets/aistudio/Fajar_Nur_Fatrian_a596db03.jpg',
  highlightPhotoPath: '/src/assets/images/fajar_highlight_gray_bg_1795677071349.jpg',
  heroArtworkPath: '/src/assets/images/hr_tech_connectivity_abstract_1795676536139.jpg',
  // Tambahkan URL profil yang valid di sini apabila telah tersedia
  linkedinUrl: '',
  githubUrl: '',
} as const;

export const UI_COPY: Record<
  Language,
  {
    nav: {
      home: string;
      about: string;
      experience: string;
      skills: string;
      education: string;
      certifications: string;
      contact: string;
    };
    hero: {
      kicker: string;
      greeting: string;
      headline: string;
      description: string;
      ctaJourney: string;
      ctaDownloadCv: string;
      uploadPhoto: string;
      changePhoto: string;
      removePhoto: string;
      photoNote: string;
    };
    highlights: { value: string; label: string; context: string }[];
    about: {
      kicker: string;
      title: string;
      paragraphs: string[];
      pillarsTitle: string;
      pillars: { title: string; desc: string }[];
    };
    experience: {
      kicker: string;
      title: string;
      subtitle: string;
      responsibilitiesLabel: string;
    };
    skills: {
      kicker: string;
      title: string;
      subtitle: string;
      allFilter: string;
    };
    education: {
      kicker: string;
      title: string;
      subtitle: string;
      gpaLabel: string;
      achievementLabel: string;
    };
    certifications: {
      kicker: string;
      title: string;
      subtitle: string;
      filterAll: string;
      filterHr: string;
      filterIt: string;
      filterAcademic: string;
      viewDocument: string;
    };
    vision: {
      kicker: string;
      title: string;
      narrative: string;
      interestsLabel: string;
      interests: string[];
    };
    contact: {
      kicker: string;
      title: string;
      subtitle: string;
      emailLabel: string;
      phoneLabel: string;
      locationLabel: string;
      emailBtn: string;
      whatsappBtn: string;
      cvBtn: string;
      copyAction: string;
      copiedFeedback: string;
      profilesLabel: string;
      linkedinLabel: string;
      githubLabel: string;
      pendingLinkNote: string;
      pendingLinkToast: string;
    };
    footer: {
      rights: string;
      backToTop: string;
    };
  }
> = {
  id: {
    nav: {
      home: 'Beranda',
      about: 'Tentang',
      experience: 'Pengalaman',
      skills: 'Keahlian',
      education: 'Pendidikan',
      certifications: 'Sertifikasi',
      contact: 'Hubungi Saya',
    },
    hero: {
      kicker: 'Human Resources · Sistem Informasi · Transformasi Digital',
      greeting: 'Halo, Saya Fajar Nur’Fatrian',
      headline: 'Profesional Human Resources dengan Latar Belakang Teknologi Informasi.',
      description:
        'Berdedikasi dalam pengelolaan sumber daya manusia, pemanfaatan teknologi, dan pengembangan solusi digital. Menggabungkan pengalaman praktis Human Resources dengan latar belakang akademis Sistem Informasi untuk menghadirkan tata kelola kerja yang efisien, berbasis data, dan terintegrasi.',
      ctaJourney: 'Telusuri Perjalanan Saya',
      ctaDownloadCv: 'Unduh CV (PDF)',
      uploadPhoto: 'Unggah Foto Profil CV',
      changePhoto: 'Ganti Foto',
      removePhoto: 'Hapus Foto',
      photoNote: 'Pratinjau lokal di browser — tampilkan foto resmi dari CV Anda.',
    },
    highlights: [
      {
        value: '4 Tahun',
        label: 'Pengalaman HR',
        context: 'Operasional & Administrasi SDM',
      },
      {
        value: '700+',
        label: 'Karyawan Terkelola',
        context: 'Administrasi Payroll & BPJS',
      },
      {
        value: 'S1',
        label: 'Sistem Informasi',
        context: 'STMIK LPKIA Bandung · IPK 3.36',
      },
      {
        value: 'HR & IT',
        label: 'Integrasi Digital',
        context: 'HRIS, Data & Analisis Sistem',
      },
    ],
    about: {
      kicker: 'Tentang Saya',
      title: 'Memadukan Empati Pengelolaan SDM dan Ketajaman Sistem Informasi',
      paragraphs: [
        'Saya adalah profesional Human Resources dengan pengalaman sekitar empat tahun dalam operasional HR, rekrutmen, administrasi payroll, hubungan karyawan (employee relations), pengelolaan data SDM, serta administrasi BPJS.',
        'Dengan latar belakang Sarjana Sistem Informasi, saya memiliki ketertarikan mendalam pada Teknologi Informasi, analisis sistem, pemrograman, dan inovasi digital.',
        'Saya meyakini bahwa perpaduan antara pemahaman Human Resources dan penguasaan teknologi mampu membantu organisasi membangun proses bisnis yang lebih efektif, efisien, dan berbasis data.',
        'Saya merupakan pribadi yang adaptif, komunikatif, berorientasi pada detail, dan memiliki semangat tinggi untuk terus belajar.',
      ],
      pillarsTitle: 'Karakter Kerja & Nilai Utama',
      pillars: [
        {
          title: 'Presisi Operasional & Data',
          desc: 'Terbiasa menjaga akurasi administrasi payroll untuk 700+ karyawan, kontrak kerja, absensi, dan kepesertaan BPJS.',
        },
        {
          title: 'Perspektif Sistem Informasi',
          desc: 'Mampu membaca alur proses bisnis dan mengoptimalkan pengelolaan database HRIS serta pelaporan berbasis spreadsheet.',
        },
        {
          title: 'Adaptif & Pembelajaran Berkelanjutan',
          desc: 'Cepat menyesuaikan diri lintas fungsi—dari layanan pelanggan, produksi digital, hingga operasional Human Resources.',
        },
      ],
    },
    experience: {
      kicker: 'Rekam Jejak Profesional',
      title: 'Pengalaman Kerja',
      subtitle:
        'Perjalanan karier yang membentuk ketelitian operasional, kecakapan komunikasi, dan pemahaman alur kerja berbasis sistem.',
      responsibilitiesLabel: 'Tanggung Jawab Utama',
    },
    skills: {
      kicker: 'Kompetensi Inti',
      title: 'Keahlian & Bidang Penguasaan',
      subtitle:
        'Rangkaian kapabilitas yang mencakup operasional Human Resources, fundamental Teknologi Informasi, pengolahan data, serta perangkat kreatif digital.',
      allFilter: 'Semua Bidang',
    },
    education: {
      kicker: 'Latar Belakang Akademis',
      title: 'Pendidikan',
      subtitle:
        'Fondasi pendidikan formal di bidang rekayasa perangkat lunak dan sistem informasi yang memperkuat pendekatan analitis dalam pengelolaan SDM.',
      gpaLabel: 'IPK',
      achievementLabel: 'Prestasi Akademik',
    },
    certifications: {
      kicker: 'Galeri Kredensial & Sertifikat',
      title: 'Sertifikasi & Penghargaan',
      subtitle:
        'Koleksi sertifikat resmi dan piagam penghargaan di bidang Human Resources, Teknologi Informasi, Jaringan, Basis Data, Bahasa, serta Prestasi Akademik.',
      filterAll: 'Semua',
      filterHr: 'Human Resources',
      filterIt: 'IT & Jaringan',
      filterAcademic: 'Akademik & Bahasa',
      viewDocument: 'Lihat Sertifikat',
    },
    vision: {
      kicker: 'Visi & Ketertarikan Profesional',
      title: 'Beyond Human Resources',
      narrative:
        'Visi saya adalah terus berkembang di titik temu antara Human Resources dan Teknologi Informasi—mengeksplorasi bagaimana perangkat digital, sistem informasi, dan pendekatan berbasis data dapat meningkatkan efektivitas organisasi sekaligus pengalaman karyawan.',
      interestsLabel: 'Fokus Pengembangan & Ketertarikan',
      interests: [
        'Human Capital Development',
        'Information Technology',
        'Digital Transformation',
        'HR Technology & HRIS',
        'Data Analytics',
        'Business Process Improvement',
        'Technology-Driven HR Solutions',
      ],
    },
    contact: {
      kicker: 'Kolaborasi & Peluang Karier',
      title: 'Hubungi Saya',
      subtitle:
        'Terbuka untuk diskusi profesional, peluang karier di bidang Human Resources & HRIS, maupun kolaborasi transformasi digital perusahaan.',
      emailLabel: 'Email',
      phoneLabel: 'Telepon / WhatsApp',
      locationLabel: 'Lokasi',
      emailBtn: 'Kirim Email',
      whatsappBtn: 'Hubungi via WhatsApp',
      cvBtn: 'Unduh CV (PDF)',
      copyAction: 'Salin',
      copiedFeedback: 'Tersalin',
      profilesLabel: 'Jejaring Profesional',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      pendingLinkNote: 'Slot siap ditautkan',
      pendingLinkToast:
        'Tautan profil ini disiapkan sebagai placeholder dan dapat diisi dengan URL valid pada konfigurasi portfolio.',
    },
    footer: {
      rights: 'Seluruh hak cipta dilindungi.',
      backToTop: 'Kembali ke Atas',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      experience: 'Experience',
      skills: 'Skills',
      education: 'Education',
      certifications: 'Certifications',
      contact: 'Contact',
    },
    hero: {
      kicker: 'Human Resources · Information Systems · Digital Transformation',
      greeting: "Hello, I'm Fajar Nur’Fatrian",
      headline: 'Human Resource Professional with an Information Technology Background.',
      description:
        'Passionate about people management, technology, and digital solutions. Combining Human Resources experience with an Information Systems background to create efficient, data-driven, and technology-enabled workplace solutions.',
      ctaJourney: 'Explore My Journey',
      ctaDownloadCv: 'Download My CV',
      uploadPhoto: 'Upload CV Portrait',
      changePhoto: 'Change Photo',
      removePhoto: 'Remove',
      photoNote: 'Local browser preview — display your official CV portrait here.',
    },
    highlights: [
      {
        value: '4 Years',
        label: 'HR Experience',
        context: 'Operations & People Administration',
      },
      {
        value: '700+',
        label: 'Employees Payroll',
        context: 'Payroll & BPJS Administration',
      },
      {
        value: 'Bachelor’s',
        label: 'Information Systems',
        context: 'STMIK LPKIA Bandung · GPA 3.36',
      },
      {
        value: 'HR & IT',
        label: 'HR & IT Enthusiast',
        context: 'HRIS, Data & Systems Thinking',
      },
    ],
    about: {
      kicker: 'About Me',
      title: 'Uniting People Operations with Information Systems Thinking',
      paragraphs: [
        'I am a Human Resource professional with approximately four years of experience in HR operations, recruitment, payroll administration, employee relations, HR data management, and BPJS administration.',
        "With a Bachelor's degree in Information Systems, I have a strong interest in Information Technology, system analysis, programming, and digital innovation.",
        'I believe that the combination of Human Resources knowledge and technological understanding can help organizations build more effective, efficient, and data-driven business processes.',
        'I am adaptable, communicative, detail-oriented, and passionate about continuous learning.',
      ],
      pillarsTitle: 'Core Work Ethos',
      pillars: [
        {
          title: 'Operational & Data Precision',
          desc: 'Experienced in maintaining accurate payroll administration for 700+ employees, contracts, attendance, and BPJS records.',
        },
        {
          title: 'Information Systems Perspective',
          desc: 'Structured in analyzing workflows and optimizing HRIS databases as well as spreadsheet-based HR reporting.',
        },
        {
          title: 'Adaptable Continuous Learner',
          desc: 'Proven versatility across customer service, digital production workflows, and corporate HR operations.',
        },
      ],
    },
    experience: {
      kicker: 'Career Timeline',
      title: 'Professional Experience',
      subtitle:
        'A chronological track record reflecting operational rigor, interpersonal communication, and technology-enabled process execution.',
      responsibilitiesLabel: 'Key Responsibilities',
    },
    skills: {
      kicker: 'Core Capabilities',
      title: 'Skills & Expertise',
      subtitle:
        'A balanced capability matrix spanning Human Resources operations, Information Technology fundamentals, productivity tools, and digital media.',
      allFilter: 'All Domains',
    },
    education: {
      kicker: 'Academic Foundation',
      title: 'Education',
      subtitle:
        'Formal education in Software Engineering and Information Systems supporting analytical, structured HR execution.',
      gpaLabel: 'GPA',
      achievementLabel: 'Academic Distinction',
    },
    certifications: {
      kicker: 'Credential Gallery',
      title: 'Certifications & Awards',
      subtitle:
        'Official certificate scans and awards spanning Human Resources, Information Technology, Networking, Databases, Language, and Academic Excellence.',
      filterAll: 'All',
      filterHr: 'Human Resources',
      filterIt: 'IT & Networking',
      filterAcademic: 'Academic & Language',
      viewDocument: 'View Certificate',
    },
    vision: {
      kicker: 'Personal Interest & Professional Vision',
      title: 'Beyond Human Resources',
      narrative:
        'My vision is to continuously grow at the intersection of Human Resources and Information Technology, exploring how digital tools, information systems, and data-driven approaches can improve organizational effectiveness and employee experience.',
      interestsLabel: 'Areas of Professional Focus',
      interests: [
        'Human Capital Development',
        'Information Technology',
        'Digital Transformation',
        'HR Technology & HRIS',
        'Data Analytics',
        'Business Process Improvement',
        'Technology-Driven HR Solutions',
      ],
    },
    contact: {
      kicker: 'Get in Touch',
      title: 'Contact Me',
      subtitle:
        'Open to professional conversations, Human Resources & HRIS opportunities, and digital transformation initiatives.',
      emailLabel: 'Email',
      phoneLabel: 'Phone / WhatsApp',
      locationLabel: 'Location',
      emailBtn: 'Email Me',
      whatsappBtn: 'WhatsApp Me',
      cvBtn: 'Download CV',
      copyAction: 'Copy',
      copiedFeedback: 'Copied',
      profilesLabel: 'Professional Profiles',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      pendingLinkNote: 'Ready to link',
      pendingLinkToast:
        'This profile slot is prepared as a placeholder and can be linked once a valid profile URL is added.',
    },
    footer: {
      rights: 'All rights reserved.',
      backToTop: 'Back to Top',
    },
  },
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'mdsb',
    role: 'HR Staff',
    company: 'PT. Multi Daya Sinergi Bersama',
    period: {
      id: 'Agustus 2022 – Juli 2026',
      en: 'August 2022 – July 2026',
    },
    domain: {
      id: 'Operasional HR & Administrasi Payroll',
      en: 'HR Operations & Payroll Administration',
    },
    responsibilities: {
      id: [
        'Administrasi Operasional HR.',
        'Dukungan Rekrutmen & Talent Acquisition.',
        'Pengelolaan Database Karyawan & HRIS.',
        'Pelaporan HR menggunakan Microsoft Excel dan Google Spreadsheet.',
        'Hubungan Karyawan (Employee Relations).',
        'Administrasi Payroll untuk 700+ karyawan.',
        'Administrasi BPJS Kesehatan & BPJS Ketenagakerjaan.',
        'Pengelolaan Kontrak Kerja dan Manajemen Absensi.',
      ],
      en: [
        'HR Operational Administration.',
        'Recruitment & Talent Acquisition Support.',
        'Employee Database & HRIS Management.',
        'HR Reporting using Microsoft Excel and Google Spreadsheet.',
        'Employee Relations.',
        'Payroll Administration for 700+ employees.',
        'BPJS Kesehatan & Ketenagakerjaan Administration.',
        'Employment Contracts and Attendance Management.',
      ],
    },
  },
  {
    id: 'hakatex',
    role: 'Staff Digital Printing',
    company: 'PT. Hakatex',
    period: {
      id: 'Desember 2021 – Juli 2022',
      en: 'December 2021 – July 2022',
    },
    domain: {
      id: 'Operasional Produksi & Sistem Digital',
      en: 'Production Workflow & Digital Operations',
    },
    responsibilities: {
      id: [
        'Pengoperasian Mesin Digital Printing & Komputer.',
        'Manajemen Alur Kerja Produksi End-to-End.',
        'Pengelolaan Inventori dan Bahan Baku.',
        'Pelaporan Produksi.',
        'Pengendalian Mutu (Quality Control).',
      ],
      en: [
        'Digital Printing Machine & Computer Operation.',
        'End-to-End Production Workflow Management.',
        'Inventory and Raw Material Management.',
        'Production Reporting.',
        'Quality Control.',
      ],
    },
  },
  {
    id: 'papyrus',
    role: 'Customer Service',
    company: 'CV. Cahaya Kasih Utama (Papyrus Photo Bandung)',
    period: {
      id: 'April 2016 – September 2017',
      en: 'April 2016 – September 2017',
    },
    domain: {
      id: 'Layanan Pelanggan & Koordinasi Operasional',
      en: 'Client Relations & Operational Coordination',
    },
    responsibilities: {
      id: [
        'Customer Relationship Management.',
        'Layanan Pelanggan & Penanganan Keluhan.',
        'Manajemen Pemesanan (Booking) & Penjadwalan.',
        'Pelaporan Administrasi & Transaksi.',
        'Koordinasi Tim dan Pengendalian Mutu (Quality Control).',
      ],
      en: [
        'Customer Relationship Management.',
        'Customer Service & Complaint Handling.',
        'Booking & Scheduling Management.',
        'Administrative & Transaction Reporting.',
        'Team Coordination and Quality Control.',
      ],
    },
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'hr',
    title: 'Human Resources',
    subtitle: {
      id: 'Operasional SDM, Penggajian & Kepatuhan',
      en: 'People Operations, Payroll & Compliance',
    },
    items: [
      'HR Administration',
      'Recruitment & Talent Acquisition',
      'Payroll Administration',
      'Employee Relations',
      'HRIS & Employee Database',
      'BPJS Administration',
      'HR Reporting',
    ],
  },
  {
    id: 'it',
    title: 'Information Technology',
    subtitle: {
      id: 'Analisis Sistem & Fondasi Pemrograman',
      en: 'System Thinking & Computing Fundamentals',
    },
    items: [
      'System Analysis',
      'Programming & Coding Fundamentals',
      'Information Systems',
      'IT & Digital Technology Enthusiasm',
    ],
  },
  {
    id: 'data',
    title: 'Data & Productivity Tools',
    subtitle: {
      id: 'Pengolahan Data & Administrasi Korporat',
      en: 'Data Processing & Enterprise Office Suite',
    },
    items: ['Microsoft Excel', 'Google Spreadsheet', 'Microsoft Office'],
  },
  {
    id: 'creative',
    title: 'Creative & Digital Tools',
    subtitle: {
      id: 'Komunikasi Visual & Konten Digital',
      en: 'Visual Communication & Digital Media',
    },
    items: ['Adobe Photoshop', 'Canva', 'CapCut', 'Video Editing'],
  },
];

export const EDUCATIONS: EducationItem[] = [
  {
    id: 'lpkia',
    institution: 'STMIK LPKIA Bandung',
    degree: {
      id: 'S1 Sistem Informasi (Bachelor of Information Systems)',
      en: 'Bachelor of Information Systems',
    },
    period: '2017 – 2021',
    gpa: '3.36',
    highlight: {
      id: 'Peringkat 9 Terbaik Sidang Tugas Akhir, Tahun Akademik 2020–2021.',
      en: 'Ranked 9th Best in Undergraduate Thesis Defense, Academic Year 2020–2021.',
    },
  },
  {
    id: 'medikacom',
    institution: 'SMK Medikacom Bandung',
    degree: {
      id: 'Rekayasa Perangkat Lunak (Software Engineering)',
      en: 'Software Engineering',
    },
    period: '2012 – 2015',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'talent-acq',
    title: 'Talent Acquisition (TA)',
    focus: {
      id: 'Rekrutmen, Manpower Planning & Teknik Interview',
      en: 'Recruitment, Manpower Planning & Interviewing',
    },
    iconKey: 'talent',
    category: 'hr',
    issuer: 'PT. MSDM Indonesia Bisa (ManajemenSDM.net)',
    issuedDate: '18–19 Mei 2024',
    credentialId: 'NO.2402240792/HRTA/MSDM/V/2024',
    imagePath: '/assets/thumbnails/cert_talent_acquisition.jpg',
    pdfPath: '/assets/aistudio/Fajar_Nur_F_e_certifiate_TA_07_4b40b7c0.pdf',
  },
  {
    id: 'hrga-staff',
    title: 'eCourse HR: HRGA Staff',
    focus: {
      id: 'Operasional Human Resources & General Affairs',
      en: 'Human Resources & General Affairs Operations',
    },
    iconKey: 'hr',
    category: 'hr',
    issuer: 'PT MSDM Indonesia Bisa (ManajemenSDM.net)',
    issuedDate: '05 Mei 2024',
    imagePath: '/assets/aistudio/Fajar_Nur_Fatrian-1_page-0001_81061701.jpg',
    pdfPath: '/assets/aistudio/Fajar_Nur_Fatrian-1_186b9082.pdf',
  },
  {
    id: 'hr-gen',
    title: 'eCourse HR: 27 Skill Penting HR Generalis',
    focus: {
      id: 'Operasional & Tata Kelola HR Generalist',
      en: 'End-to-End HR Generalist Competencies',
    },
    iconKey: 'hr',
    category: 'hr',
    issuer: 'PT MSDM Indonesia Bisa (ManajemenSDM.net)',
    issuedDate: '03 September 2023',
    imagePath: '/assets/aistudio/Fajar_Nur_Fatrian_page-0001_f29f6573.jpg',
    pdfPath: '/assets/aistudio/Fajar_Nur_Fatrian_750c1192.pdf',
  },
  {
    id: 'mtcna',
    title: 'MikroTik Certified Network Associate (MTCNA)',
    focus: {
      id: 'Infrastruktur & Jaringan Komputer',
      en: 'Computer Networking & Routing',
    },
    iconKey: 'network',
    category: 'it',
    issuer: 'MikroTikls SIA',
    issuedDate: '07 Juli 2019',
    credentialId: '1907NA7749',
    imagePath: '/assets/aistudio/img20211021_16230005_001_04f0894a.png',
  },
  {
    id: 'mta',
    title: 'Microsoft Technology Associate (MTA) — Database Administration',
    focus: {
      id: 'Fundamental Administrasi Basis Data',
      en: 'Database Administration Fundamentals',
    },
    iconKey: 'tech',
    category: 'it',
    issuer: 'Microsoft',
    issuedDate: '10 Februari 2019',
    credentialId: 'wbERz-FMXL',
    imagePath: '/assets/aistudio/img20211021_16243897_001_3ee97338.png',
  },
  {
    id: 'oracle',
    title: 'Oracle Academy — Java Programming',
    focus: {
      id: 'Pemrograman & Sistem Informasi',
      en: 'Java Programming & Information Systems',
    },
    iconKey: 'database',
    category: 'it',
    issuer: 'Oracle Academy',
    issuedDate: '28 Juli 2018',
    imagePath: '/assets/aistudio/img20211021_16261376_001_bdde7398.png',
  },
  {
    id: 'axioo',
    title: 'Axioo Technology Specialist — Hardware Fundamentals',
    focus: {
      id: 'Perakitan & Fundamental Perangkat Keras',
      en: 'Hardware Fundamentals & Netbook Assembly',
    },
    iconKey: 'tech',
    category: 'it',
    issuer: 'Axioo Technology',
    credentialId: 'EXAM #01-A',
    imagePath: '/assets/aistudio/img20211021_16344475_001_f70a37b6.png',
  },
  {
    id: 'b-one',
    title: 'Certificate of Competency — SMK Medikacom',
    focus: {
      id: 'Uji Kompetensi Keahlian Rekayasa Perangkat Lunak',
      en: 'National Software Engineering Competency Exam',
    },
    iconKey: 'tech',
    category: 'it',
    issuer: 'B One Corporation',
    issuedDate: '20 Februari 2015',
    credentialId: '560.15-T2C-BONE',
    imagePath: '/assets/aistudio/img20211021_16312093_001_a235971b.png',
  },
  {
    id: 'piagam-skripsi',
    title: 'Piagam Penghargaan Prestasi Akademik (Peringkat 9 Skripsi)',
    focus: {
      id: 'Sidang Skripsi S1 Sistem Informasi 2020–2021',
      en: '9th Best Undergraduate Thesis Defense 2020–2021',
    },
    iconKey: 'office',
    category: 'academic',
    issuer: 'STMIK LPKIA Bandung',
    issuedDate: '25 September 2021',
    imagePath: '/assets/thumbnails/piagam_prestasi_lpkia.jpg',
    pdfPath: '/assets/aistudio/img052_d15c236b.pdf',
  },
  {
    id: 'toeic',
    title: 'TOEIC — Official Institutional Score Report',
    focus: {
      id: 'Komunikasi Bahasa Inggris Bisnis (Total Score 360)',
      en: 'Business English Listening & Reading (Score 360)',
    },
    iconKey: 'language',
    category: 'academic',
    issuer: 'ETS / PKN & STMIK LPKIA Bandung',
    issuedDate: '24 Februari 2021',
    imagePath: '/assets/aistudio/img20211021_16275378_001_79ee1807.png',
  },
  {
    id: 'mos',
    title: 'Microsoft Office Specialist (MOS)',
    focus: {
      id: 'Produktivitas & Pengolahan Data Perkantoran',
      en: 'Enterprise Office Productivity',
    },
    iconKey: 'office',
    category: 'it',
  },
];
