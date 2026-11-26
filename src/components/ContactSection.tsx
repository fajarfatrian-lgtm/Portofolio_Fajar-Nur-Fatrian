import { FormEvent, useState } from 'react';
import {
  Mail,
  MessageCircle,
  MapPin,
  Download,
  Copy,
  Check,
  Linkedin,
  Github,
  ArrowUpRight,
  Loader2,
  Send,
  LogIn,
} from 'lucide-react';
import { User, signInWithPopup } from 'firebase/auth';
import { Language, PROFILE_CONFIG, UI_COPY } from '../data/portfolioData';
import { auth, googleProvider } from '../firebase';
import { PortfolioProfileDoc, submitRecruiterInquiry } from '../services/portfolioFirestore';
import { downloadCvPdf } from '../utils/downloadCv';

interface ContactSectionProps {
  lang: Language;
  profile: PortfolioProfileDoc;
  currentUser: User | null;
}

export function ContactSection({ lang, profile, currentUser }: ContactSectionProps) {
  const copy = UI_COPY[lang].contact;
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [placeholderNotice, setPlaceholderNotice] = useState<string | null>(null);
  const [cvStatus, setCvStatus] = useState<'idle' | 'downloading' | 'done' | 'error'>('idle');
  const [cvError, setCvError] = useState<string | null>(null);

  // Recruiter Inquiry Form (Firestore)
  const [organization, setOrganization] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [inquiryFeedback, setInquiryFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Ignore clipboard unavailability
    }
  };

  const handlePendingProfileClick = (label: string) => {
    setPlaceholderNotice(`${label}: ${copy.pendingLinkToast}`);
    window.setTimeout(() => setPlaceholderNotice(null), 4500);
  };

  const handleDownloadCv = async () => {
    setCvStatus('downloading');
    setCvError(null);
    const result = await downloadCvPdf(
      PROFILE_CONFIG.cvPdfPath,
      PROFILE_CONFIG.cvDownloadName,
      PROFILE_CONFIG.cvFirebaseStoragePath
    );
    if (result.ok) {
      setCvStatus('done');
      window.setTimeout(() => setCvStatus('idle'), 2500);
    } else {
      setCvStatus('error');
      setCvError(result.error ?? 'Gagal mengunduh CV PDF.');
    }
  };

  const handleGoogleSignIn = async () => {
    setInquiryFeedback(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setInquiryFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal masuk dengan Google.',
      });
    }
  };

  const handleSubmitInquiry = async (e: FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    if (message.trim().length < 5 || subject.trim().length < 1) {
      setInquiryFeedback({
        type: 'error',
        text:
          lang === 'id'
            ? 'Mohon lengkapi subjek dan isi pesan minimal 5 karakter.'
            : 'Please enter a subject and a message of at least 5 characters.',
      });
      return;
    }

    setSubmitting(true);
    setInquiryFeedback(null);
    try {
      await submitRecruiterInquiry({ organization, subject, message });
      setOrganization('');
      setSubject('');
      setMessage('');
      setInquiryFeedback({
        type: 'success',
        text:
          lang === 'id'
            ? 'Pesan Anda telah tersimpan di Firebase dan siap ditinjau oleh Fajar.'
            : 'Your inquiry has been saved to Firebase for Fajar to review.',
      });
    } catch (err) {
      setInquiryFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal mengirim pesan.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-[#F8F9F7] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Title, Direct Action Buttons & Recruiter Inquiry Form */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wider text-[#2F7772] uppercase">
              {copy.kicker}
            </p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#142B3B] sm:text-3xl">
              {copy.title}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#525B63]">
              {copy.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#142B3B] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1E3D52] whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4 text-[#C6A66B]" aria-hidden="true" />
                <span>{copy.emailBtn}</span>
              </a>

              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#2F7772] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#25615D] whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{copy.whatsappBtn}</span>
              </a>

              <button
                type="button"
                onClick={handleDownloadCv}
                disabled={cvStatus === 'downloading'}
                className="inline-flex items-center gap-2 rounded-lg border border-[#142B3B]/20 bg-white px-5 py-3 text-sm font-semibold text-[#142B3B] transition-colors duration-150 hover:border-[#2F7772] hover:text-[#2F7772] disabled:opacity-70 whitespace-nowrap shrink-0"
              >
                {cvStatus === 'downloading' ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : cvStatus === 'done' ? (
                  <Check className="h-4 w-4 text-[#2F7772]" aria-hidden="true" />
                ) : (
                  <Download className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {cvStatus === 'done'
                    ? lang === 'id'
                      ? 'CV Terunduh'
                      : 'Downloaded'
                    : copy.cvBtn}
                </span>
              </button>
            </div>

            {cvError && (
              <p role="alert" className="mt-3 text-xs font-medium text-red-700">
                {cvError}
              </p>
            )}

            {/* Direct Message Saved to Firebase Firestore */}
            <div className="mt-10 rounded-xl border border-[#142B3B]/12 bg-white p-6">
              <h3 className="text-sm font-bold text-[#142B3B]">
                {lang === 'id' ? 'Kirim Pesan Rekrutmen / Kolaborasi' : 'Send a Direct Message'}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#525B63]">
                {lang === 'id'
                  ? 'Pesan tersimpan secara aman di database Firebase untuk ditindaklanjuti.'
                  : 'Messages are stored securely in Firebase for direct follow-up.'}
              </p>

              {!currentUser ? (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#142B3B]/10 bg-[#F8F9F7] p-4">
                  <span className="text-xs text-[#525B63]">
                    {lang === 'id'
                      ? 'Masuk dengan akun Google Anda untuk mengirim pesan terverifikasi.'
                      : 'Sign in with Google to send a verified inquiry.'}
                  </span>
                  <button
                    type="button"
                    onClick={handleGoogleSignIn}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#142B3B] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E3D52] whitespace-nowrap shrink-0"
                  >
                    <LogIn className="h-3.5 w-3.5 text-[#C6A66B]" aria-hidden="true" />
                    <span>{lang === 'id' ? 'Masuk dengan Google' : 'Sign in with Google'}</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitInquiry} className="mt-4 space-y-3">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium text-[#525B63]">
                        {lang === 'id' ? 'Perusahaan / Instansi' : 'Company / Organization'}
                      </label>
                      <input
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        maxLength={160}
                        placeholder={lang === 'id' ? 'Opsional' : 'Optional'}
                        className="mt-1 w-full rounded-lg border border-[#142B3B]/15 bg-[#F8F9F7] px-3 py-2 text-sm text-[#142B3B] focus:border-[#2F7772] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#525B63]">
                        {lang === 'id' ? 'Subjek' : 'Subject'}
                      </label>
                      <input
                        type="text"
                        required
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        maxLength={160}
                        placeholder={
                          lang === 'id' ? 'Contoh: Peluang HR Staff' : 'e.g., HR Opportunity'
                        }
                        className="mt-1 w-full rounded-lg border border-[#142B3B]/15 bg-[#F8F9F7] px-3 py-2 text-sm text-[#142B3B] focus:border-[#2F7772] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#525B63]">
                      {lang === 'id' ? 'Pesan' : 'Message'}
                    </label>
                    <textarea
                      rows={3}
                      required
                      minLength={5}
                      maxLength={2000}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        lang === 'id'
                          ? 'Tuliskan pesan atau jadwal diskusi...'
                          : 'Write your message or interview details...'
                      }
                      className="mt-1 w-full rounded-lg border border-[#142B3B]/15 bg-[#F8F9F7] px-3 py-2 text-sm text-[#142B3B] focus:border-[#2F7772] focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-[#525B63]">
                      {currentUser.email}
                    </span>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#2F7772] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#25615D] disabled:opacity-60 whitespace-nowrap shrink-0"
                    >
                      {submitting ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      ) : (
                        <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{lang === 'id' ? 'Kirim Pesan' : 'Send Message'}</span>
                    </button>
                  </div>
                </form>
              )}

              {inquiryFeedback && (
                <p
                  role="status"
                  className={`mt-3 rounded-md border px-3 py-2 text-xs ${
                    inquiryFeedback.type === 'success'
                      ? 'border-[#2F7772]/40 bg-[#F8F9F7] text-[#142B3B]'
                      : 'border-red-300 bg-red-50 text-red-800'
                  }`}
                >
                  {inquiryFeedback.text}
                </p>
              )}
            </div>
          </div>

          {/* Right Column: Direct Contact Details & Professional Profiles */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-[#142B3B]/12 bg-white p-7">
              <div className="mb-5 flex items-center gap-3.5 border-b border-[#142B3B]/10 pb-5">
                <img
                  src={PROFILE_CONFIG.profilePhotoPath}
                  alt={`Foto profil ${profile.fullName}`}
                  referrerPolicy="no-referrer"
                  className="h-14 w-12 shrink-0 rounded-md border border-[#142B3B]/15 object-cover object-top"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[#142B3B]">
                    {profile.fullName}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-[#525B63]">
                    HR Professional · Information Systems
                  </p>
                </div>
              </div>

              <div className="divide-y divide-[#142B3B]/10">
                {/* Email */}
                <div className="flex items-center justify-between gap-4 pb-5">
                  <div className="flex min-w-0 items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#142B3B]/10 bg-[#F8F9F7] text-[#2F7772]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#525B63]">{copy.emailLabel}</p>
                      <a
                        href={`mailto:${profile.email}`}
                        className="mt-0.5 block truncate text-sm font-semibold text-[#142B3B] hover:text-[#2F7772]"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(profile.email, 'email')}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#142B3B]/15 px-3 py-1.5 text-xs font-medium text-[#142B3B] transition-colors hover:bg-[#F8F9F7]"
                    aria-label={`${copy.copyAction} ${copy.emailLabel}`}
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#2F7772]" aria-hidden="true" />
                        <span className="text-[#2F7772]">{copy.copiedFeedback}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{copy.copyAction}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone / WhatsApp */}
                <div className="flex items-center justify-between gap-4 py-5">
                  <div className="flex min-w-0 items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#142B3B]/10 bg-[#F8F9F7] text-[#2F7772]">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#525B63]">{copy.phoneLabel}</p>
                      <a
                        href={profile.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block font-mono text-sm font-semibold text-[#142B3B] hover:text-[#2F7772] tabular-nums"
                      >
                        {profile.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(profile.phoneDisplay, 'phone')}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#142B3B]/15 px-3 py-1.5 text-xs font-medium text-[#142B3B] transition-colors hover:bg-[#F8F9F7]"
                    aria-label={`${copy.copyAction} ${copy.phoneLabel}`}
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#2F7772]" aria-hidden="true" />
                        <span className="text-[#2F7772]">{copy.copiedFeedback}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{copy.copyAction}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="flex items-start gap-3.5 py-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#142B3B]/10 bg-[#F8F9F7] text-[#2F7772]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#525B63]">{copy.locationLabel}</p>
                    <p className="mt-0.5 text-sm font-semibold text-[#142B3B]">
                      {profile.location}
                    </p>
                  </div>
                </div>

                {/* LinkedIn & GitHub Slots */}
                <div className="pt-5">
                  <p className="text-xs font-medium text-[#525B63]">{copy.profilesLabel}</p>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {profile.linkedinUrl ? (
                      <a
                        href={profile.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-lg border border-[#142B3B]/15 px-4 py-2.5 text-sm font-semibold text-[#142B3B] transition-colors hover:border-[#2F7772]"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Linkedin className="h-4 w-4 text-[#2F7772]" aria-hidden="true" />
                          {copy.linkedinLabel}
                        </span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handlePendingProfileClick(copy.linkedinLabel)}
                        className="flex items-center justify-between rounded-lg border border-dashed border-[#142B3B]/20 px-4 py-2.5 text-left text-sm font-medium text-[#525B63] transition-colors hover:border-[#142B3B]/40 hover:text-[#142B3B]"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Linkedin className="h-4 w-4 text-[#525B63]" aria-hidden="true" />
                          {copy.linkedinLabel}
                        </span>
                        <span className="text-xs text-[#525B63]/80">{copy.pendingLinkNote}</span>
                      </button>
                    )}

                    {profile.githubUrl ? (
                      <a
                        href={profile.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-lg border border-[#142B3B]/15 px-4 py-2.5 text-sm font-semibold text-[#142B3B] transition-colors hover:border-[#2F7772]"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Github className="h-4 w-4 text-[#2F7772]" aria-hidden="true" />
                          {copy.githubLabel}
                        </span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handlePendingProfileClick(copy.githubLabel)}
                        className="flex items-center justify-between rounded-lg border border-dashed border-[#142B3B]/20 px-4 py-2.5 text-left text-sm font-medium text-[#525B63] transition-colors hover:border-[#142B3B]/40 hover:text-[#142B3B]"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Github className="h-4 w-4 text-[#525B63]" aria-hidden="true" />
                          {copy.githubLabel}
                        </span>
                        <span className="text-xs text-[#525B63]/80">{copy.pendingLinkNote}</span>
                      </button>
                    )}
                  </div>

                  {placeholderNotice && (
                    <p
                      role="status"
                      className="mt-3 rounded-md border border-[#C6A66B]/40 bg-[#F8F9F7] px-3 py-2 text-xs text-[#142B3B]"
                    >
                      {placeholderNotice}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
