import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  Timestamp,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import {
  CERTIFICATIONS,
  CertificationItem,
  EDUCATIONS,
  EducationItem,
  EXPERIENCES,
  ExperienceItem,
  Language,
  PROFILE_CONFIG,
  SKILL_CATEGORIES,
  SkillCategory,
  UI_COPY,
} from '../data/portfolioData';

export const ADMIN_EMAILS = ['fnurfatrian@gmail.com', 'nurfatrianfajar@gmail.com'] as const;

export function isAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  return ADMIN_EMAILS.includes(email.toLowerCase() as (typeof ADMIN_EMAILS)[number]);
}

export interface PortfolioProfileDoc {
  fullName: string;
  shortName: string;
  professionalTitle: string;
  tagline: string;
  location: string;
  email: string;
  phoneDisplay: string;
  whatsappUrl: string;
  linkedinUrl: string;
  githubUrl: string;
  defaultLang: Language;
  aboutTitleId: string;
  aboutTitleEn: string;
  aboutParagraphsId: string[];
  aboutParagraphsEn: string[];
  visionNarrativeId: string;
  visionNarrativeEn: string;
  visionInterests: string[];
}

export interface InquiryItem {
  id: string;
  senderUid: string;
  senderName: string;
  senderEmail: string;
  organization?: string;
  subject: string;
  message: string;
  status: 'new' | 'reviewed';
  createdAt?: Timestamp;
}

export function getDefaultProfileDoc(): PortfolioProfileDoc {
  return {
    fullName: PROFILE_CONFIG.fullName,
    shortName: PROFILE_CONFIG.shortName,
    professionalTitle: PROFILE_CONFIG.professionalTitle,
    tagline: PROFILE_CONFIG.tagline,
    location: PROFILE_CONFIG.location,
    email: PROFILE_CONFIG.email,
    phoneDisplay: PROFILE_CONFIG.phoneDisplay,
    whatsappUrl: PROFILE_CONFIG.whatsappUrl,
    linkedinUrl: PROFILE_CONFIG.linkedinUrl,
    githubUrl: PROFILE_CONFIG.githubUrl,
    defaultLang: 'id',
    aboutTitleId: UI_COPY.id.about.title,
    aboutTitleEn: UI_COPY.en.about.title,
    aboutParagraphsId: [...UI_COPY.id.about.paragraphs],
    aboutParagraphsEn: [...UI_COPY.en.about.paragraphs],
    visionNarrativeId: UI_COPY.id.vision.narrative,
    visionNarrativeEn: UI_COPY.en.vision.narrative,
    visionInterests: [...UI_COPY.id.vision.interests],
  };
}

export async function ensurePortfolioSeeded(uid: string): Promise<void> {
  const rootPath = 'portfolio/main';
  try {
    const rootRef = doc(db, 'portfolio', 'main');
    const snap = await getDoc(rootRef);
    if (snap.exists()) return;

    const batch = writeBatch(db);
    const defaults = getDefaultProfileDoc();

    batch.set(rootRef, {
      ...defaults,
      updatedByUid: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    EXPERIENCES.forEach((exp, idx) => {
      const ref = doc(db, 'portfolio', 'main', 'experiences', exp.id);
      batch.set(ref, {
        role: exp.role,
        company: exp.company,
        periodId: exp.period.id,
        periodEn: exp.period.en,
        domainId: exp.domain.id,
        domainEn: exp.domain.en,
        responsibilitiesId: exp.responsibilities.id,
        responsibilitiesEn: exp.responsibilities.en,
        sortOrder: idx + 1,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });

    SKILL_CATEGORIES.forEach((cat, idx) => {
      const ref = doc(db, 'portfolio', 'main', 'skillCategories', cat.id);
      batch.set(ref, {
        title: cat.title,
        subtitleId: cat.subtitle.id,
        subtitleEn: cat.subtitle.en,
        items: cat.items,
        sortOrder: idx + 1,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });

    EDUCATIONS.forEach((edu, idx) => {
      const ref = doc(db, 'portfolio', 'main', 'educations', edu.id);
      batch.set(ref, {
        institution: edu.institution,
        degreeId: edu.degree.id,
        degreeEn: edu.degree.en,
        period: edu.period,
        gpa: edu.gpa ?? '',
        highlightId: edu.highlight?.id ?? '',
        highlightEn: edu.highlight?.en ?? '',
        sortOrder: idx + 1,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });

    CERTIFICATIONS.forEach((cert, idx) => {
      const ref = doc(db, 'portfolio', 'main', 'certifications', cert.id);
      batch.set(ref, {
        title: cert.title,
        focusId: cert.focus.id,
        focusEn: cert.focus.en,
        iconKey: cert.iconKey,
        sortOrder: idx + 1,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, rootPath);
  }
}

export function subscribePortfolioProfile(
  onData: (profile: PortfolioProfileDoc | null, existsInDb: boolean) => void,
  onError?: (err: Error) => void
) {
  const path = 'portfolio/main';
  return onSnapshot(
    doc(db, 'portfolio', 'main'),
    (snap) => {
      if (!snap.exists()) {
        onData(null, false);
        return;
      }
      const d = snap.data();
      onData(
        {
          fullName: String(d.fullName ?? PROFILE_CONFIG.fullName),
          shortName: String(d.shortName ?? PROFILE_CONFIG.shortName),
          professionalTitle: String(d.professionalTitle ?? PROFILE_CONFIG.professionalTitle),
          tagline: String(d.tagline ?? PROFILE_CONFIG.tagline),
          location: String(d.location ?? PROFILE_CONFIG.location),
          email: String(d.email ?? PROFILE_CONFIG.email),
          phoneDisplay: String(d.phoneDisplay ?? PROFILE_CONFIG.phoneDisplay),
          whatsappUrl: String(d.whatsappUrl ?? PROFILE_CONFIG.whatsappUrl),
          linkedinUrl: String(d.linkedinUrl ?? ''),
          githubUrl: String(d.githubUrl ?? ''),
          defaultLang: d.defaultLang === 'en' ? 'en' : 'id',
          aboutTitleId: String(d.aboutTitleId ?? UI_COPY.id.about.title),
          aboutTitleEn: String(d.aboutTitleEn ?? UI_COPY.en.about.title),
          aboutParagraphsId: Array.isArray(d.aboutParagraphsId)
            ? d.aboutParagraphsId.map(String)
            : [...UI_COPY.id.about.paragraphs],
          aboutParagraphsEn: Array.isArray(d.aboutParagraphsEn)
            ? d.aboutParagraphsEn.map(String)
            : [...UI_COPY.en.about.paragraphs],
          visionNarrativeId: String(d.visionNarrativeId ?? UI_COPY.id.vision.narrative),
          visionNarrativeEn: String(d.visionNarrativeEn ?? UI_COPY.en.vision.narrative),
          visionInterests: Array.isArray(d.visionInterests)
            ? d.visionInterests.map(String)
            : [...UI_COPY.id.vision.interests],
        },
        true
      );
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, path);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) onError(wrapped);
      }
    }
  );
}

export function subscribeExperiences(
  onData: (items: ExperienceItem[]) => void
) {
  const path = 'portfolio/main/experiences';
  const q = query(collection(db, path), orderBy('sortOrder', 'asc'));
  return onSnapshot(
    q,
    (snap) => {
      if (snap.empty) {
        onData(EXPERIENCES);
        return;
      }
      onData(
        snap.docs.map((docSnap) => {
          const d = docSnap.data();
          return {
            id: docSnap.id,
            role: String(d.role ?? ''),
            company: String(d.company ?? ''),
            period: { id: String(d.periodId ?? ''), en: String(d.periodEn ?? '') },
            domain: { id: String(d.domainId ?? ''), en: String(d.domainEn ?? '') },
            responsibilities: {
              id: Array.isArray(d.responsibilitiesId) ? d.responsibilitiesId.map(String) : [],
              en: Array.isArray(d.responsibilitiesEn) ? d.responsibilitiesEn.map(String) : [],
            },
          };
        })
      );
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export function subscribeSkillCategories(
  onData: (items: SkillCategory[]) => void
) {
  const path = 'portfolio/main/skillCategories';
  const q = query(collection(db, path), orderBy('sortOrder', 'asc'));
  return onSnapshot(
    q,
    (snap) => {
      if (snap.empty) {
        onData(SKILL_CATEGORIES);
        return;
      }
      onData(
        snap.docs.map((docSnap) => {
          const d = docSnap.data();
          return {
            id: docSnap.id,
            title: String(d.title ?? ''),
            subtitle: { id: String(d.subtitleId ?? ''), en: String(d.subtitleEn ?? '') },
            items: Array.isArray(d.items) ? d.items.map(String) : [],
          };
        })
      );
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export function subscribeEducations(
  onData: (items: EducationItem[]) => void
) {
  const path = 'portfolio/main/educations';
  const q = query(collection(db, path), orderBy('sortOrder', 'asc'));
  return onSnapshot(
    q,
    (snap) => {
      if (snap.empty) {
        onData(EDUCATIONS);
        return;
      }
      onData(
        snap.docs.map((docSnap) => {
          const d = docSnap.data();
          const highlightId = d.highlightId ? String(d.highlightId) : '';
          const highlightEn = d.highlightEn ? String(d.highlightEn) : '';
          return {
            id: docSnap.id,
            institution: String(d.institution ?? ''),
            degree: { id: String(d.degreeId ?? ''), en: String(d.degreeEn ?? '') },
            period: String(d.period ?? ''),
            gpa: d.gpa ? String(d.gpa) : undefined,
            highlight:
              highlightId || highlightEn
                ? { id: highlightId, en: highlightEn || highlightId }
                : undefined,
          };
        })
      );
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export function subscribeCertifications(
  onData: (items: CertificationItem[]) => void
) {
  const path = 'portfolio/main/certifications';
  const q = query(collection(db, path), orderBy('sortOrder', 'asc'));
  const staticById = new Map(CERTIFICATIONS.map((c) => [c.id, c]));

  return onSnapshot(
    q,
    (snap) => {
      if (snap.empty) {
        onData(CERTIFICATIONS);
        return;
      }
      const fromDb: CertificationItem[] = snap.docs.map((docSnap) => {
        const d = docSnap.data();
        const base = staticById.get(docSnap.id);
        return {
          id: docSnap.id,
          title: d.title ? String(d.title) : (base?.title ?? ''),
          focus: {
            id: d.focusId ? String(d.focusId) : (base?.focus.id ?? ''),
            en: d.focusEn ? String(d.focusEn) : (base?.focus.en ?? ''),
          },
          iconKey: (d.iconKey as CertificationItem['iconKey']) || base?.iconKey || 'office',
          category: base?.category ?? 'it',
          issuer: base?.issuer,
          issuedDate: base?.issuedDate,
          credentialId: base?.credentialId,
          imagePath: base?.imagePath,
          pdfPath: base?.pdfPath,
        };
      });
      const dbIds = new Set(fromDb.map((item) => item.id));
      const extras = CERTIFICATIONS.filter((c) => !dbIds.has(c.id));
      onData([...fromDb, ...extras]);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export async function savePortfolioProfile(profile: PortfolioProfileDoc): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('Authentication required');
  const path = 'portfolio/main';
  const ref = doc(db, 'portfolio', 'main');
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await ensurePortfolioSeeded(user.uid);
    }
    await updateDoc(ref, {
      fullName: profile.fullName.slice(0, 120),
      shortName: profile.shortName.slice(0, 80),
      professionalTitle: profile.professionalTitle.slice(0, 200),
      tagline: profile.tagline.slice(0, 200),
      location: profile.location.slice(0, 120),
      email: profile.email.slice(0, 150),
      phoneDisplay: profile.phoneDisplay.slice(0, 40),
      whatsappUrl: profile.whatsappUrl.slice(0, 200),
      linkedinUrl: profile.linkedinUrl.slice(0, 300),
      githubUrl: profile.githubUrl.slice(0, 300),
      defaultLang: profile.defaultLang,
      aboutTitleId: profile.aboutTitleId.slice(0, 200),
      aboutTitleEn: profile.aboutTitleEn.slice(0, 200),
      aboutParagraphsId: profile.aboutParagraphsId.slice(0, 10),
      aboutParagraphsEn: profile.aboutParagraphsEn.slice(0, 10),
      visionNarrativeId: profile.visionNarrativeId.slice(0, 1000),
      visionNarrativeEn: profile.visionNarrativeEn.slice(0, 1000),
      visionInterests: profile.visionInterests.slice(0, 20),
      updatedByUid: user.uid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function upsertExperience(
  item: ExperienceItem,
  sortOrder: number
): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('Authentication required');
  await ensurePortfolioSeeded(user.uid);
  const safeId = item.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64) || `exp_${Date.now()}`;
  const path = `portfolio/main/experiences/${safeId}`;
  const ref = doc(db, 'portfolio', 'main', 'experiences', safeId);
  try {
    const existing = await getDoc(ref);
    if (existing.exists()) {
      await updateDoc(ref, {
        role: item.role.slice(0, 150),
        company: item.company.slice(0, 200),
        periodId: item.period.id.slice(0, 100),
        periodEn: item.period.en.slice(0, 100),
        domainId: item.domain.id.slice(0, 150),
        domainEn: item.domain.en.slice(0, 150),
        responsibilitiesId: item.responsibilities.id.slice(0, 20),
        responsibilitiesEn: item.responsibilities.en.slice(0, 20),
        sortOrder,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        role: item.role.slice(0, 150),
        company: item.company.slice(0, 200),
        periodId: item.period.id.slice(0, 100),
        periodEn: item.period.en.slice(0, 100),
        domainId: item.domain.id.slice(0, 150),
        domainEn: item.domain.en.slice(0, 150),
        responsibilitiesId: item.responsibilities.id.slice(0, 20),
        responsibilitiesEn: item.responsibilities.en.slice(0, 20),
        sortOrder,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteExperience(id: string): Promise<void> {
  const safeId = id.replace(/[^a-zA-Z0-9_-]/g, '');
  const path = `portfolio/main/experiences/${safeId}`;
  try {
    await deleteDoc(doc(db, 'portfolio', 'main', 'experiences', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function upsertSkillCategory(
  item: SkillCategory,
  sortOrder: number
): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('Authentication required');
  await ensurePortfolioSeeded(user.uid);
  const safeId = item.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64) || `skill_${Date.now()}`;
  const path = `portfolio/main/skillCategories/${safeId}`;
  const ref = doc(db, 'portfolio', 'main', 'skillCategories', safeId);
  try {
    const existing = await getDoc(ref);
    if (existing.exists()) {
      await updateDoc(ref, {
        title: item.title.slice(0, 120),
        subtitleId: item.subtitle.id.slice(0, 200),
        subtitleEn: item.subtitle.en.slice(0, 200),
        items: item.items.slice(0, 30),
        sortOrder,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        title: item.title.slice(0, 120),
        subtitleId: item.subtitle.id.slice(0, 200),
        subtitleEn: item.subtitle.en.slice(0, 200),
        items: item.items.slice(0, 30),
        sortOrder,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function upsertCertification(
  item: CertificationItem,
  sortOrder: number
): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('Authentication required');
  await ensurePortfolioSeeded(user.uid);
  const safeId = item.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64) || `cert_${Date.now()}`;
  const path = `portfolio/main/certifications/${safeId}`;
  const ref = doc(db, 'portfolio', 'main', 'certifications', safeId);
  try {
    const existing = await getDoc(ref);
    if (existing.exists()) {
      await updateDoc(ref, {
        title: item.title.slice(0, 180),
        focusId: item.focus.id.slice(0, 180),
        focusEn: item.focus.en.slice(0, 180),
        iconKey: item.iconKey,
        sortOrder,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        title: item.title.slice(0, 180),
        focusId: item.focus.id.slice(0, 180),
        focusEn: item.focus.en.slice(0, 180),
        iconKey: item.iconKey,
        sortOrder,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteCertification(id: string): Promise<void> {
  const safeId = id.replace(/[^a-zA-Z0-9_-]/g, '');
  const path = `portfolio/main/certifications/${safeId}`;
  try {
    await deleteDoc(doc(db, 'portfolio', 'main', 'certifications', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function submitRecruiterInquiry(input: {
  organization: string;
  subject: string;
  message: string;
}): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('Silakan masuk dengan Google terlebih dahulu.');
  const inquiryId = `inq_${Date.now()}_${user.uid.slice(0, 8)}`;
  const path = `inquiries/${inquiryId}`;
  try {
    await setDoc(doc(db, 'inquiries', inquiryId), {
      senderUid: user.uid,
      senderName: (user.displayName || user.email || 'Pengunjung').slice(0, 120),
      senderEmail: (user.email || '').slice(0, 160),
      organization: input.organization.trim().slice(0, 160),
      subject: input.subject.trim().slice(0, 160),
      message: input.message.trim().slice(0, 2000),
      status: 'new',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export function subscribeInquiries(
  userUid: string,
  admin: boolean,
  onData: (items: InquiryItem[]) => void
) {
  const path = 'inquiries';
  const q = admin
    ? query(collection(db, path), orderBy('createdAt', 'desc'))
    : query(
        collection(db, path),
        where('senderUid', '==', userUid),
        orderBy('createdAt', 'desc')
      );

  return onSnapshot(
    q,
    (snap) => {
      onData(
        snap.docs.map((docSnap) => {
          const d = docSnap.data();
          return {
            id: docSnap.id,
            senderUid: String(d.senderUid ?? ''),
            senderName: String(d.senderName ?? ''),
            senderEmail: String(d.senderEmail ?? ''),
            organization: d.organization ? String(d.organization) : '',
            subject: String(d.subject ?? ''),
            message: String(d.message ?? ''),
            status: d.status === 'reviewed' ? 'reviewed' : 'new',
            createdAt: d.createdAt as Timestamp | undefined,
          };
        })
      );
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export async function markInquiryReviewed(id: string): Promise<void> {
  const safeId = id.replace(/[^a-zA-Z0-9_-]/g, '');
  const path = `inquiries/${safeId}`;
  try {
    await updateDoc(doc(db, 'inquiries', safeId), {
      status: 'reviewed',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
