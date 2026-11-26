import { useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from './firebase';
import {
  CERTIFICATIONS,
  CertificationItem,
  EDUCATIONS,
  EducationItem,
  EXPERIENCES,
  ExperienceItem,
  Language,
  SKILL_CATEGORIES,
  SkillCategory,
} from './data/portfolioData';
import {
  ensurePortfolioSeeded,
  getDefaultProfileDoc,
  isAdminEmail,
  PortfolioProfileDoc,
  subscribeCertifications,
  subscribeEducations,
  subscribeExperiences,
  subscribePortfolioProfile,
  subscribeSkillCategories,
} from './services/portfolioFirestore';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { EducationSection } from './components/EducationSection';
import { CertificationsSection } from './components/CertificationsSection';
import { VisionSection } from './components/VisionSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AdminDrawer } from './components/AdminDrawer';

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let meta = document.querySelector<HTMLMetaElement>(selector);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attribute, key);
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
}

export default function App() {
  const [lang, setLang] = useState<Language>('id');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<PortfolioProfileDoc>(getDefaultProfileDoc);
  const [dbSeeded, setDbSeeded] = useState(false);
  const [experiences, setExperiences] = useState<ExperienceItem[]>(EXPERIENCES);
  const [skillCategories, setSkillCategories] = useState<SkillCategory[]>(SKILL_CATEGORIES);
  const [educations, setEducations] = useState<EducationItem[]>(EDUCATIONS);
  const [certifications, setCertifications] = useState<CertificationItem[]>(CERTIFICATIONS);
  const [adminOpen, setAdminOpen] = useState(false);

  // Dynamically update document lang, <title>, OpenGraph, Twitter, and canonical SEO metadata
  useEffect(() => {
    document.documentElement.lang = lang;

    const seoTitle =
      lang === 'id'
        ? `${profile.fullName} — Profesional HR & Antusias Teknologi Informasi`
        : `${profile.fullName} — HR Professional & IT Enthusiast Portfolio`;

    const seoDescription =
      lang === 'id'
        ? `Portfolio resmi ${profile.fullName} — Spesialis Human Resources (4 tahun pengalaman, payroll 700+ karyawan, HRIS) dengan latar belakang S1 Sistem Informasi.`
        : `Official portfolio of ${profile.fullName} — Human Resource Professional with 4 years of HR operations, 700+ payroll administration, and an Information Systems degree.`;

    const seoKeywords =
      lang === 'id'
        ? 'Fajar Nur’Fatrian, Human Resources, Sistem Informasi, HR Professional, IT Enthusiast, HRIS, Payroll, Bandung'
        : 'Fajar Nur’Fatrian, Human Resources, Information Systems, HR Professional, IT Enthusiast, HRIS, Payroll Administration, Digital Transformation';

    document.title = seoTitle;

    setMetaTag('meta[name="description"]', 'name', 'description', seoDescription);
    setMetaTag('meta[name="keywords"]', 'name', 'keywords', seoKeywords);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', seoTitle);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', seoDescription);
    setMetaTag(
      'meta[property="og:locale"]',
      'property',
      'og:locale',
      lang === 'id' ? 'id_ID' : 'en_US'
    );
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', seoTitle);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', seoDescription);

    if (typeof window !== 'undefined') {
      const currentUrl = window.location.origin + window.location.pathname;
      setMetaTag('meta[property="og:url"]', 'property', 'og:url', currentUrl);

      let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = currentUrl;
    }
  }, [lang, profile.fullName]);

  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      if (user && isAdminEmail(user.email)) {
        void ensurePortfolioSeeded(user.uid);
      }
    });

    const unsubProfile = subscribePortfolioProfile((docData, existsInDb) => {
      setDbSeeded(existsInDb);
      if (docData) {
        setProfile(docData);
        setLang(docData.defaultLang);
      }
    });

    const unsubExp = subscribeExperiences(setExperiences);
    const unsubSkills = subscribeSkillCategories(setSkillCategories);
    const unsubEdu = subscribeEducations(setEducations);
    const unsubCerts = subscribeCertifications(setCertifications);

    return () => {
      unsubAuth();
      unsubProfile();
      unsubExp();
      unsubSkills();
      unsubEdu();
      unsubCerts();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F9F7] text-[#252B30]">
      <Navbar lang={lang} brandName={profile.shortName} />
      <main>
        <HeroSection lang={lang} onChangeLang={setLang} profile={profile} />
        <AboutSection lang={lang} profile={profile} />
        <ExperienceSection lang={lang} experiences={experiences} />
        <SkillsSection lang={lang} skillCategories={skillCategories} />
        <EducationSection lang={lang} educations={educations} />
        <CertificationsSection lang={lang} certifications={certifications} />
        <VisionSection lang={lang} profile={profile} />
        <ContactSection lang={lang} profile={profile} currentUser={currentUser} />
      </main>
      <Footer
        lang={lang}
        profile={profile}
        onOpenAdmin={() => setAdminOpen(true)}
      />
      <AdminDrawer
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        lang={lang}
        currentUser={currentUser}
        profile={profile}
        experiences={experiences}
        certifications={certifications}
        dbSeeded={dbSeeded}
      />
    </div>
  );
}
