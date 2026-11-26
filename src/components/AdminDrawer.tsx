import { FormEvent, useEffect, useState } from 'react';
import {
  X,
  LogIn,
  LogOut,
  Save,
  Plus,
  Trash2,
  Check,
  Loader2,
  Database,
  Mail,
} from 'lucide-react';
import { User, signInWithPopup, signOut } from 'firebase/auth';
import { auth, googleProvider } from '../firebase';
import { CertificationItem, ExperienceItem, Language } from '../data/portfolioData';
import {
  InquiryItem,
  PortfolioProfileDoc,
  deleteCertification,
  deleteExperience,
  ensurePortfolioSeeded,
  isAdminEmail,
  markInquiryReviewed,
  savePortfolioProfile,
  subscribeInquiries,
  upsertCertification,
  upsertExperience,
} from '../services/portfolioFirestore';

interface AdminDrawerProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
  currentUser: User | null;
  profile: PortfolioProfileDoc;
  experiences: ExperienceItem[];
  certifications: CertificationItem[];
  dbSeeded: boolean;
}

export function AdminDrawer({
  open,
  onClose,
  lang,
  currentUser,
  profile,
  experiences,
  certifications,
  dbSeeded,
}: AdminDrawerProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'experience' | 'certifications' | 'inquiries'>('profile');
  const [formProfile, setFormProfile] = useState<PortfolioProfileDoc>(profile);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);

  // New Experience Form
  const [newRole, setNewRole] = useState('');
  const [newCompany, setNewCompany] = useState('');
  const [newPeriodId, setNewPeriodId] = useState('');
  const [newDomainId, setNewDomainId] = useState('');
  const [newResponsibilities, setNewResponsibilities] = useState('');

  // New Certification Form
  const [newCertTitle, setNewCertTitle] = useState('');
  const [newCertFocus, setNewCertFocus] = useState('');
  const [newCertIcon, setNewCertIcon] = useState<CertificationItem['iconKey']>('hr');

  const isAdmin = isAdminEmail(currentUser?.email);

  useEffect(() => {
    setFormProfile(profile);
  }, [profile]);

  useEffect(() => {
    if (!open || !currentUser || !isAdmin) return;
    const unsub = subscribeInquiries(currentUser.uid, true, setInquiries);
    return () => unsub();
  }, [open, currentUser, isAdmin]);

  if (!open) return null;

  const showFeedback = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback(null), 3500);
  };

  const handleLogin = async () => {
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      if (isAdminEmail(cred.user.email)) {
        await ensurePortfolioSeeded(cred.user.uid);
        showFeedback('Terhubung ke Firebase sebagai Admin.');
      }
    } catch (err) {
      showFeedback(err instanceof Error ? err.message : 'Gagal masuk.');
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    showFeedback('Keluar dari sesi admin.');
  };

  const handleSeedNow = async () => {
    if (!currentUser) return;
    setSaving(true);
    try {
      await ensurePortfolioSeeded(currentUser.uid);
      showFeedback('Data awal portfolio berhasil disimpan ke Firebase Firestore.');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await savePortfolioProfile(formProfile);
      showFeedback('Perubahan profil & konten tersimpan di Firebase.');
    } catch (err) {
      showFeedback(err instanceof Error ? err.message : 'Gagal menyimpan.');
    } finally {
      setSaving(false);
    }
  };

  const handleAddExperience = async (e: FormEvent) => {
    e.preventDefault();
    if (!newRole.trim() || !newCompany.trim()) return;
    setSaving(true);
    try {
      const items = newResponsibilities
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);
      await upsertExperience(
        {
          id: `exp_${Date.now()}`,
          role: newRole.trim(),
          company: newCompany.trim(),
          period: { id: newPeriodId.trim() || '2026', en: newPeriodId.trim() || '2026' },
          domain: {
            id: newDomainId.trim() || 'Human Resources',
            en: newDomainId.trim() || 'Human Resources',
          },
          responsibilities: { id: items, en: items },
        },
        experiences.length + 1
      );
      setNewRole('');
      setNewCompany('');
      setNewPeriodId('');
      setNewDomainId('');
      setNewResponsibilities('');
      showFeedback('Pengalaman kerja baru tersimpan di Firebase.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteExperience = async (id: string) => {
    setSaving(true);
    try {
      await deleteExperience(id);
      showFeedback('Pengalaman kerja dihapus dari Firebase.');
    } finally {
      setSaving(false);
    }
  };

  const handleAddCertification = async (e: FormEvent) => {
    e.preventDefault();
    if (!newCertTitle.trim()) return;
    setSaving(true);
    try {
      await upsertCertification(
        {
          id: `cert_${Date.now()}`,
          title: newCertTitle.trim(),
          focus: {
            id: newCertFocus.trim() || 'Kompetensi Profesional',
            en: newCertFocus.trim() || 'Professional Credential',
          },
          iconKey: newCertIcon,
        },
        certifications.length + 1
      );
      setNewCertTitle('');
      setNewCertFocus('');
      showFeedback('Sertifikasi baru tersimpan di Firebase.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteCertification = async (id: string) => {
    setSaving(true);
    try {
      await deleteCertification(id);
      showFeedback('Sertifikasi dihapus dari Firebase.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#142B3B]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Kelola Portfolio Firebase"
    >
      <div className="flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#142B3B]/10 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Database className="h-4 w-4 text-[#2F7772]" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-bold text-[#142B3B]">
                {lang === 'id' ? 'Kelola Konten Portfolio (Firebase)' : 'Portfolio CMS (Firebase)'}
              </h2>
              <p className="text-xs text-[#525B63]">
                {dbSeeded
                  ? 'Database Firestore aktif & tersinkronisasi'
                  : 'Menunggu sinkronisasi data awal ke Firestore'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#142B3B]/15 text-[#142B3B] hover:bg-[#F8F9F7]"
            aria-label="Tutup panel admin"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Auth Gate */}
        {!currentUser ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <div className="max-w-sm">
              <h3 className="text-base font-bold text-[#142B3B]">
                Masuk sebagai Pemilik Portfolio
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#525B63]">
                Gunakan akun Google terdaftar (<span className="font-mono text-xs">fnurfatrian@gmail.com</span> atau{' '}
                <span className="font-mono text-xs">nurfatrianfajar@gmail.com</span>) untuk mengedit seluruh data portfolio dan menyimpannya ke Firebase.
              </p>
              <button
                type="button"
                onClick={handleLogin}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#142B3B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E3D52]"
              >
                <LogIn className="h-4 w-4 text-[#C6A66B]" aria-hidden="true" />
                <span>Masuk dengan Google</span>
              </button>
            </div>
          </div>
        ) : !isAdmin ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <div className="max-w-sm">
              <h3 className="text-base font-bold text-[#142B3B]">Akses Terbatas</h3>
              <p className="mt-2 text-sm text-[#525B63]">
                Akun <span className="font-medium text-[#142B3B]">{currentUser.email}</span> tidak memiliki izin admin untuk mengubah data portfolio.
              </p>
              <button
                type="button"
                onClick={handleLogout}
                className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[#142B3B]/20 px-4 py-2 text-xs font-semibold text-[#142B3B]"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ganti Akun</span>
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Admin Toolbar & Tabs */}
            <div className="border-b border-[#142B3B]/10 bg-[#F8F9F7] px-6 py-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-medium text-[#525B63]">
                  Admin: <strong className="text-[#142B3B]">{currentUser.email}</strong>
                </span>
                <div className="flex items-center gap-2">
                  {!dbSeeded && (
                    <button
                      type="button"
                      onClick={handleSeedNow}
                      disabled={saving}
                      className="rounded-md bg-[#2F7772] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#25615D]"
                    >
                      Simpan Data Awal ke Firebase
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1 rounded-md border border-[#142B3B]/15 bg-white px-3 py-1.5 text-xs font-medium text-[#142B3B] hover:bg-[#F8F9F7]"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Keluar</span>
                  </button>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-1">
                {(
                  [
                    ['profile', 'Profil & Tautan'],
                    ['experience', 'Pengalaman'],
                    ['certifications', 'Sertifikasi'],
                    ['inquiries', `Pesan (${inquiries.length})`],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveTab(key)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                      activeTab === key
                        ? 'bg-[#142B3B] text-white'
                        : 'text-[#525B63] hover:text-[#142B3B]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Feedback Banner */}
            {feedback && (
              <div className="border-b border-[#2F7772]/30 bg-[#2F7772]/10 px-6 py-2.5 text-xs font-medium text-[#142B3B]">
                {feedback}
              </div>
            )}

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {activeTab === 'profile' && (
                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-[#525B63]">Nama Lengkap</label>
                      <input
                        type="text"
                        required
                        value={formProfile.fullName}
                        onChange={(e) =>
                          setFormProfile({ ...formProfile, fullName: e.target.value })
                        }
                        className="mt-1 w-full rounded-lg border border-[#142B3B]/15 px-3 py-2 text-sm text-[#142B3B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#525B63]">Nama Navbar</label>
                      <input
                        type="text"
                        required
                        value={formProfile.shortName}
                        onChange={(e) =>
                          setFormProfile({ ...formProfile, shortName: e.target.value })
                        }
                        className="mt-1 w-full rounded-lg border border-[#142B3B]/15 px-3 py-2 text-sm text-[#142B3B]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#525B63]">Gelar Profesional</label>
                    <input
                      type="text"
                      required
                      value={formProfile.professionalTitle}
                      onChange={(e) =>
                        setFormProfile({ ...formProfile, professionalTitle: e.target.value })
                      }
                      className="mt-1 w-full rounded-lg border border-[#142B3B]/15 px-3 py-2 text-sm text-[#142B3B]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#525B63]">Tagline</label>
                    <input
                      type="text"
                      required
                      value={formProfile.tagline}
                      onChange={(e) =>
                        setFormProfile({ ...formProfile, tagline: e.target.value })
                      }
                      className="mt-1 w-full rounded-lg border border-[#142B3B]/15 px-3 py-2 text-sm text-[#142B3B]"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label className="block text-xs font-medium text-[#525B63]">Email</label>
                      <input
                        type="email"
                        required
                        value={formProfile.email}
                        onChange={(e) =>
                          setFormProfile({ ...formProfile, email: e.target.value })
                        }
                        className="mt-1 w-full rounded-lg border border-[#142B3B]/15 px-3 py-2 text-sm text-[#142B3B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#525B63]">WhatsApp / Telp</label>
                      <input
                        type="text"
                        required
                        value={formProfile.phoneDisplay}
                        onChange={(e) =>
                          setFormProfile({ ...formProfile, phoneDisplay: e.target.value })
                        }
                        className="mt-1 w-full rounded-lg border border-[#142B3B]/15 px-3 py-2 text-sm text-[#142B3B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#525B63]">Bahasa Default</label>
                      <select
                        value={formProfile.defaultLang}
                        onChange={(e) =>
                          setFormProfile({
                            ...formProfile,
                            defaultLang: e.target.value === 'en' ? 'en' : 'id',
                          })
                        }
                        className="mt-1 w-full rounded-lg border border-[#142B3B]/15 px-3 py-2 text-sm text-[#142B3B]"
                      >
                        <option value="id">Bahasa Indonesia</option>
                        <option value="en">English</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-[#525B63]">URL LinkedIn</label>
                      <input
                        type="url"
                        placeholder="https://linkedin.com/in/..."
                        value={formProfile.linkedinUrl}
                        onChange={(e) =>
                          setFormProfile({ ...formProfile, linkedinUrl: e.target.value })
                        }
                        className="mt-1 w-full rounded-lg border border-[#142B3B]/15 px-3 py-2 text-sm text-[#142B3B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#525B63]">URL GitHub</label>
                      <input
                        type="url"
                        placeholder="https://github.com/..."
                        value={formProfile.githubUrl}
                        onChange={(e) =>
                          setFormProfile({ ...formProfile, githubUrl: e.target.value })
                        }
                        className="mt-1 w-full rounded-lg border border-[#142B3B]/15 px-3 py-2 text-sm text-[#142B3B]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#525B63]">
                      Judul Tentang Saya (ID)
                    </label>
                    <input
                      type="text"
                      required
                      value={formProfile.aboutTitleId}
                      onChange={(e) =>
                        setFormProfile({ ...formProfile, aboutTitleId: e.target.value })
                      }
                      className="mt-1 w-full rounded-lg border border-[#142B3B]/15 px-3 py-2 text-sm text-[#142B3B]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#525B63]">
                      Narasi Visi Beyond Human Resources (ID)
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={formProfile.visionNarrativeId}
                      onChange={(e) =>
                        setFormProfile({ ...formProfile, visionNarrativeId: e.target.value })
                      }
                      className="mt-1 w-full rounded-lg border border-[#142B3B]/15 px-3 py-2 text-sm text-[#142B3B]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#142B3B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E3D52] disabled:opacity-60"
                  >
                    {saving ? (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <Save className="h-4 w-4 text-[#C6A66B]" aria-hidden="true" />
                    )}
                    <span>Simpan Perubahan ke Firebase</span>
                  </button>
                </form>
              )}

              {activeTab === 'experience' && (
                <div className="space-y-6">
                  <div className="space-y-3">
                    {experiences.map((exp) => (
                      <div
                        key={exp.id}
                        className="flex items-center justify-between gap-4 rounded-lg border border-[#142B3B]/12 p-4"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#142B3B]">{exp.role}</p>
                          <p className="text-xs text-[#525B63]">
                            {exp.company} · {exp.period.id}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteExperience(exp.id)}
                          disabled={saving}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#142B3B]/15 text-[#525B63] hover:text-red-700"
                          aria-label={`Hapus ${exp.role}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <form
                    onSubmit={handleAddExperience}
                    className="space-y-3 rounded-xl border border-[#142B3B]/12 bg-[#F8F9F7] p-5"
                  >
                    <h3 className="text-xs font-bold tracking-wider text-[#142B3B] uppercase">
                      Tambah Pengalaman Baru
                    </h3>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        required
                        placeholder="Jabatan (mis. HR Supervisor)"
                        value={newRole}
                        onChange={(e) => setNewRole(e.target.value)}
                        className="rounded-lg border border-[#142B3B]/15 bg-white px-3 py-2 text-sm"
                      />
                      <input
                        type="text"
                        required
                        placeholder="Nama Perusahaan"
                        value={newCompany}
                        onChange={(e) => setNewCompany(e.target.value)}
                        className="rounded-lg border border-[#142B3B]/15 bg-white px-3 py-2 text-sm"
                      />
                      <input
                        type="text"
                        placeholder="Periode (mis. Agustus 2026 – Sekarang)"
                        value={newPeriodId}
                        onChange={(e) => setNewPeriodId(e.target.value)}
                        className="rounded-lg border border-[#142B3B]/15 bg-white px-3 py-2 text-sm"
                      />
                      <input
                        type="text"
                        placeholder="Bidang (mis. HR Operations & HRIS)"
                        value={newDomainId}
                        onChange={(e) => setNewDomainId(e.target.value)}
                        className="rounded-lg border border-[#142B3B]/15 bg-white px-3 py-2 text-sm"
                      />
                    </div>
                    <textarea
                      rows={3}
                      placeholder="Daftar tanggung jawab (pisahkan per baris)"
                      value={newResponsibilities}
                      onChange={(e) => setNewResponsibilities(e.target.value)}
                      className="w-full rounded-lg border border-[#142B3B]/15 bg-white px-3 py-2 text-sm"
                    />
                    <button
                      type="submit"
                      disabled={saving}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#2F7772] px-4 py-2 text-xs font-semibold text-white hover:bg-[#25615D]"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>Simpan Pengalaman</span>
                    </button>
                  </form>
                </div>
              )}

              {activeTab === 'certifications' && (
                <div className="space-y-6">
                  <div className="space-y-3">
                    {certifications.map((cert) => (
                      <div
                        key={cert.id}
                        className="flex items-center justify-between gap-4 rounded-lg border border-[#142B3B]/12 p-4"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#142B3B]">{cert.title}</p>
                          <p className="text-xs text-[#525B63]">{cert.focus.id}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteCertification(cert.id)}
                          disabled={saving}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#142B3B]/15 text-[#525B63] hover:text-red-700"
                          aria-label={`Hapus ${cert.title}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <form
                    onSubmit={handleAddCertification}
                    className="space-y-3 rounded-xl border border-[#142B3B]/12 bg-[#F8F9F7] p-5"
                  >
                    <h3 className="text-xs font-bold tracking-wider text-[#142B3B] uppercase">
                      Tambah Sertifikasi
                    </h3>
                    <input
                      type="text"
                      required
                      placeholder="Nama Sertifikasi"
                      value={newCertTitle}
                      onChange={(e) => setNewCertTitle(e.target.value)}
                      className="w-full rounded-lg border border-[#142B3B]/15 bg-white px-3 py-2 text-sm"
                    />
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        placeholder="Fokus Bidang"
                        value={newCertFocus}
                        onChange={(e) => setNewCertFocus(e.target.value)}
                        className="rounded-lg border border-[#142B3B]/15 bg-white px-3 py-2 text-sm"
                      />
                      <select
                        value={newCertIcon}
                        onChange={(e) =>
                          setNewCertIcon(e.target.value as CertificationItem['iconKey'])
                        }
                        className="rounded-lg border border-[#142B3B]/15 bg-white px-3 py-2 text-sm"
                      >
                        <option value="hr">Human Resources</option>
                        <option value="talent">Talent Acquisition</option>
                        <option value="office">Office Productivity</option>
                        <option value="tech">Information Technology</option>
                        <option value="network">Networking</option>
                        <option value="database">Database</option>
                        <option value="language">Language</option>
                      </select>
                    </div>
                    <button
                      type="submit"
                      disabled={saving}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#2F7772] px-4 py-2 text-xs font-semibold text-white hover:bg-[#25615D]"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>Simpan Sertifikasi</span>
                    </button>
                  </form>
                </div>
              )}

              {activeTab === 'inquiries' && (
                <div className="space-y-3">
                  {inquiries.length === 0 ? (
                    <div className="rounded-xl border border-[#142B3B]/10 bg-[#F8F9F7] p-8 text-center text-sm text-[#525B63]">
                      Belum ada pesan masuk dari pengunjung.
                    </div>
                  ) : (
                    inquiries.map((inq) => (
                      <div
                        key={inq.id}
                        className="rounded-xl border border-[#142B3B]/12 bg-[#F8F9F7] p-5"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-sm font-bold text-[#142B3B]">{inq.subject}</p>
                            <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-[#525B63]">
                              <Mail className="h-3.5 w-3.5 text-[#2F7772]" aria-hidden="true" />
                              <span>
                                {inq.senderName} ({inq.senderEmail})
                                {inq.organization ? ` · ${inq.organization}` : ''}
                              </span>
                            </p>
                          </div>
                          {inq.status === 'new' ? (
                            <button
                              type="button"
                              onClick={() => markInquiryReviewed(inq.id)}
                              className="inline-flex items-center gap-1 rounded-md bg-[#142B3B] px-3 py-1 text-xs font-semibold text-white"
                            >
                              <Check className="h-3.5 w-3.5 text-[#C6A66B]" aria-hidden="true" />
                              <span>Tandai Ditinjau</span>
                            </button>
                          ) : (
                            <span className="text-xs font-semibold text-[#2F7772]">Ditinjau</span>
                          )}
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-[#252B30]">
                          {inq.message}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
