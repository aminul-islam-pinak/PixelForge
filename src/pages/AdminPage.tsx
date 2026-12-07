import React, { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import {
  ArrowLeft,
  CheckCircle2,
  Cloud,
  Download,
  Eye,
  EyeOff,
  FileText,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import {
  AdminStatusResponse,
  BlogCategory,
  BlogPost,
  ContactSubmission,
  PortfolioCategory,
  PortfolioItem,
  PublicContentPayload,
  QuoteInquiry,
  ServiceItem,
  SiteSettings,
  TestimonialItem,
} from '../types/api';
import { adminApi, getAdminToken } from '../api/client';
import {
  deleteContactFromFirestore,
  deleteQuoteFromFirestore,
  downloadQuoteAttachmentFromFirestore,
  fetchAdminInquiriesFromFirestore,
  saveSiteContentToFirestore,
  updateContactStatusInFirestore,
  updateQuoteStatusInFirestore,
} from '../api/firestoreStore';
import {
  auth,
  isAuthorizedAdminUser,
  signInWithAdminGoogle,
  signOutFirebaseAdmin,
} from '../firebase';
import { updateDocumentSeo, useRouter } from '../lib/router';

type AdminTab =
  | 'inquiries'
  | 'services'
  | 'portfolio'
  | 'blog'
  | 'testimonials'
  | 'settings';

export function AdminPage({
  content,
  onContentChange,
}: {
  content: PublicContentPayload;
  onContentChange: (next: PublicContentPayload) => void;
}) {
  const { navigate } = useRouter();
  const [status, setStatus] = useState<AdminStatusResponse | null>(null);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [firebaseAuthReady, setFirebaseAuthReady] = useState(false);
  const [username, setUsername] = useState('pixelforge_admin');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showSetupPass, setShowSetupPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [showLoginPass, setShowLoginPass] = useState(false);
  const [showNewAdminPass, setShowNewAdminPass] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  const [tab, setTab] = useState<AdminTab>('inquiries');
  const [quotes, setQuotes] = useState<QuoteInquiry[]>([]);
  const [contacts, setContacts] = useState<ContactSubmission[]>([]);
  const [inquiryFilter, setInquiryFilter] = useState<'all' | 'new' | 'reviewed' | 'archived'>('all');
  const [refreshingInquiries, setRefreshingInquiries] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Editable forms state
  const [settingsForm, setSettingsForm] = useState<SiteSettings>(content.settings);
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);
  const [editingPortfolio, setEditingPortfolio] = useState<PortfolioItem | null>(null);
  const [isNewPortfolio, setIsNewPortfolio] = useState(false);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [isNewBlog, setIsNewBlog] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<TestimonialItem | null>(null);
  const [isNewTestimonial, setIsNewTestimonial] = useState(false);
  const [newAdminPass, setNewAdminPass] = useState('');

  const isFirebaseAdmin = isAuthorizedAdminUser(firebaseUser);
  const hasUnauthorizedGoogleUser = Boolean(firebaseUser && !isFirebaseAdmin);
  const isBackendAdmin = Boolean(status?.authenticated && getAdminToken());
  const isAnyAuthenticated = isFirebaseAdmin || isBackendAdmin;

  useEffect(() => {
    setSettingsForm(content.settings);
  }, [content.settings]);

  useEffect(() => {
    updateDocumentSeo('Admin Dashboard – PixelForge', 'PixelForge content and inquiry portal.');
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      setFirebaseAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const loadProtectedData = useCallback(async () => {
    try {
      const mergedQuotes = new Map<string, QuoteInquiry>();
      const mergedContacts = new Map<string, ContactSubmission>();

      if (isAuthorizedAdminUser(auth.currentUser)) {
        const fsData = await fetchAdminInquiriesFromFirestore();
        fsData.quotes.forEach((q) => mergedQuotes.set(q.id, q));
        fsData.contacts.forEach((c) => mergedContacts.set(c.id, c));
      }

      if (getAdminToken()) {
        try {
          const localData = await adminApi.getInquiries();
          localData.quotes.forEach((q) => {
            if (!mergedQuotes.has(q.id)) {
              mergedQuotes.set(q.id, { ...q, source: 'local' });
            }
          });
          localData.contacts.forEach((c) => {
            if (!mergedContacts.has(c.id)) {
              mergedContacts.set(c.id, { ...c, source: 'local' });
            }
          });
        } catch {
          // Ignore backend-only error when Cloud Firestore is active
        }
      }

      const sortDesc = <T extends { createdAt: string }>(arr: T[]) =>
        arr.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

      setQuotes(sortDesc(Array.from(mergedQuotes.values())));
      setContacts(sortDesc(Array.from(mergedContacts.values())));
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to load inquiries.');
    }
  }, []);

  const refreshStatus = useCallback(async () => {
    try {
      setStatusError(null);
      const st = await adminApi.getStatus();
      setStatus(st);
      if ((st.authenticated && getAdminToken()) || isAuthorizedAdminUser(auth.currentUser)) {
        await loadProtectedData();
      }
    } catch (err) {
      setStatusError(
        err instanceof Error ? err.message : 'Unable to reach admin status service.'
      );
    }
  }, [loadProtectedData]);

  useEffect(() => {
    refreshStatus();
  }, [refreshStatus]);

  useEffect(() => {
    if (firebaseAuthReady && isFirebaseAdmin) {
      void loadProtectedData();
    }
  }, [firebaseAuthReady, isFirebaseAdmin, loadProtectedData]);

  const showNotice = (msg: string) => {
    setErrorMsg(null);
    setNotice(msg);
    window.setTimeout(() => setNotice(null), 4000);
  };

  const [unauthorizedDomainHint, setUnauthorizedDomainHint] = useState<string | null>(null);

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    setErrorMsg(null);
    setUnauthorizedDomainHint(null);
    setAuthBusy(true);
    try {
      const user = await signInWithAdminGoogle();
      if (!isAuthorizedAdminUser(user)) {
        const msg = `Signed in as ${user.email || 'unknown account'}, which does not have PixelForge Admin access. Please choose aminulislam2025.skz@gmail.com or md.aminulislampinak@gmail.com.`;
        setAuthError(msg);
        setErrorMsg(msg);
        return;
      }
      await loadProtectedData();
      showNotice('Google Cloud Inbox connected successfully.');
    } catch (err) {
      const raw = err instanceof Error ? err.message : String(err);
      let friendly = raw || 'Google sign-in failed.';
      if (raw.includes('auth/unauthorized-domain')) {
        const host = window.location.hostname;
        setUnauthorizedDomainHint(host);
        friendly = `This domain (${host}) is not authorized for Google Sign-In yet. Add "${host}" in Firebase Console → Authentication → Settings → Authorized domains.`;
      } else if (raw.includes('auth/popup-blocked')) {
        friendly = 'Your browser blocked the Google sign-in popup. Please allow popups for this site and try again.';
      } else if (raw.includes('auth/popup-closed-by-user') || raw.includes('auth/cancelled-popup-request')) {
        friendly = 'Google sign-in popup closed before completing. If this keeps happening on a live domain, make sure this domain is added under Firebase Authorized domains.';
      }
      setAuthError(friendly);
      setErrorMsg(friendly);
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (username.trim().length < 3) {
      setAuthError('Username must be at least 3 characters.');
      return;
    }
    if (password.length < 8) {
      setAuthError('Please choose a password of at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }
    setAuthBusy(true);
    try {
      const res = await adminApi.setupAccount(username.trim(), password);
      if (!res.ok) {
        setAuthError(res.error || 'Setup failed.');
        return;
      }
      setPassword('');
      setConfirmPassword('');
      await refreshStatus();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to save admin account.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthBusy(true);
    try {
      const res = await adminApi.login(username.trim(), password);
      if (!res.ok) {
        setAuthError(res.error || 'Login failed.');
        return;
      }
      setPassword('');
      await refreshStatus();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to sign in. Please try again.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    adminApi.logout();
    try {
      await signOutFirebaseAdmin();
    } catch {
      // Ignore signout errors
    }
    setQuotes([]);
    setContacts([]);
    await refreshStatus();
  };

  const persistContentChanges = async (nextContent: PublicContentPayload) => {
    onContentChange(nextContent);
    if (isFirebaseAdmin) {
      await saveSiteContentToFirestore(nextContent);
    }
  };

  // Render loading or Auth Gate
  if (statusError) {
    return (
      <div className="max-w-[520px] mx-auto px-4 py-24 text-center space-y-3">
        <p className="text-sm text-red-700">{statusError}</p>
        <button
          type="button"
          onClick={() => refreshStatus()}
          className="px-4 py-2 text-xs font-medium bg-[#292720] text-[#FAF9F6] rounded-sm cursor-pointer"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!status || !firebaseAuthReady) {
    return (
      <div className="max-w-[520px] mx-auto px-4 py-24 text-center text-sm text-[#777166]">
        Checking admin portal status...
      </div>
    );
  }

  if (!isAnyAuthenticated) {
    return (
      <div className="bg-[#FAF9F6] py-16 px-4">
        <div className="max-w-[460px] mx-auto bg-[#FFFFFF] border border-[#E5E1D9] p-8 rounded-sm">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-xs text-[#777166] hover:text-[#292720] mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Website</span>
          </button>

          <div className="w-10 h-10 bg-[#F0EDE6] border border-[#E5E1D9] flex items-center justify-center rounded-sm text-[#A58B72] mb-4">
            <Lock className="w-4 h-4" />
          </div>

          <div className="mb-6 pb-6 border-b border-[#E5E1D9]">
            <h2 className="font-display text-2xl font-semibold text-[#292720]">
              Cloud Portal Sign In
            </h2>
            <p className="mt-1.5 text-xs text-[#777166] leading-relaxed">
              Sign in with your PixelForge Google account to access permanent Cloud Inquiries,
              download attachments, and save site edits across sessions.
            </p>
            <button
              type="button"
              disabled={authBusy}
              onClick={handleGoogleSignIn}
              className="mt-4 w-full py-3 px-4 text-sm font-medium bg-[#292720] text-[#FAF9F6] hover:bg-[#3f3b31] rounded-sm cursor-pointer disabled:opacity-60 flex items-center justify-center gap-2.5"
            >
              <Cloud className="w-4 h-4" />
              <span>{authBusy ? 'Connecting...' : 'Sign in with Google'}</span>
            </button>
            {hasUnauthorizedGoogleUser && (
              <div className="mt-3 p-3 bg-amber-50 border border-amber-200 text-xs text-amber-950 rounded-sm space-y-2">
                <p>
                  Signed in as <strong>{firebaseUser?.email}</strong>, which is not authorized for
                  Admin access.
                </p>
                <button
                  type="button"
                  onClick={() => signOutFirebaseAdmin()}
                  className="underline font-medium cursor-pointer"
                >
                  Switch Google Account
                </button>
              </div>
            )}
            {unauthorizedDomainHint && (
              <div className="mt-3 p-3 bg-red-50 border border-red-200 text-xs text-red-900 rounded-sm space-y-1.5">
                <p>
                  Add <code className="font-mono font-semibold">{unauthorizedDomainHint}</code> to
                  Firebase Authorized domains:
                </p>
                <a
                  href="https://console.firebase.google.com/project/storied-octane-38f9p/authentication/settings"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block underline font-medium"
                >
                  Open Firebase Auth Settings →
                </a>
              </div>
            )}
          </div>

          {status.needsSetup ? (
            <>
              <h1 className="font-display text-3xl font-semibold text-[#292720]">
                Claim Admin Account
              </h1>
              <p className="mt-2 text-sm text-[#777166] leading-relaxed">
                No admin account has been claimed yet. Choose your admin username and password
                below (or set <code className="font-mono text-xs">ADMIN_USERNAME</code> and{' '}
                <code className="font-mono text-xs">ADMIN_PASSCODE</code> in server secrets).
              </p>

              <form onSubmit={handleSetup} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#292720] mb-1.5">
                    Admin Username
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    minLength={3}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E1D9] focus:border-[#A58B72] focus:outline-none rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#292720] mb-1.5">
                    New Admin Password (min 8 chars)
                  </label>
                  <div className="relative">
                    <input
                      type={showSetupPass ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      autoComplete="new-password"
                      className="w-full px-3.5 py-2.5 pr-11 text-sm bg-[#FAF9F6] border border-[#E5E1D9] focus:border-[#A58B72] focus:outline-none rounded-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowSetupPass((prev) => !prev)}
                      aria-label={showSetupPass ? 'Hide password' : 'Show password'}
                      title={showSetupPass ? 'Hide password' : 'Show password'}
                      className="absolute inset-y-0 right-0 px-3 flex items-center text-[#777166] hover:text-[#292720] cursor-pointer"
                    >
                      {showSetupPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#292720] mb-1.5">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPass ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      autoComplete="new-password"
                      className="w-full px-3.5 py-2.5 pr-11 text-sm bg-[#FAF9F6] border border-[#E5E1D9] focus:border-[#A58B72] focus:outline-none rounded-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPass((prev) => !prev)}
                      aria-label={showConfirmPass ? 'Hide password' : 'Show password'}
                      title={showConfirmPass ? 'Hide password' : 'Show password'}
                      className="absolute inset-y-0 right-0 px-3 flex items-center text-[#777166] hover:text-[#292720] cursor-pointer"
                    >
                      {showConfirmPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                {authError && (
                  <p className="text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2 rounded-sm">
                    {authError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full py-3 text-sm font-medium bg-[#292720] text-[#FAF9F6] hover:bg-[#3f3b31] rounded-sm cursor-pointer disabled:opacity-60"
                >
                  {authBusy ? 'Saving...' : 'Claim & Open Dashboard'}
                </button>
              </form>
            </>
          ) : (
            <>
              <h1 className="font-display text-3xl font-semibold text-[#292720]">
                PixelForge Admin Sign In
              </h1>
              <p className="mt-2 text-sm text-[#777166]">
                Enter your administrator username and password to manage inquiries, portfolio
                samples, services, articles, and site settings.
              </p>

              {status.configuredViaEnv && (
                <div className="mt-4 p-3.5 bg-[#F0EDE6] border border-[#E5E1D9] rounded-sm text-xs text-[#292720] leading-relaxed">
                  <p className="font-medium">Managed via Server Secrets</p>
                  <p className="mt-1 text-[#777166]">
                    Sign in with the <code className="font-mono text-[#292720]">ADMIN_PASSCODE</code>{' '}
                    set in <strong>AI Studio → Settings → Secrets</strong> (default username:{' '}
                    <code className="font-mono text-[#292720]">pixelforge_admin</code> unless{' '}
                    <code className="font-mono text-[#292720]">ADMIN_USERNAME</code> is set). To
                    set a custom password directly here instead, clear{' '}
                    <code className="font-mono text-[#292720]">ADMIN_PASSCODE</code> in Secrets and
                    reload.
                  </p>
                </div>
              )}

              <form onSubmit={handleLogin} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#292720] mb-1.5">
                    Admin Username
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    autoComplete="username"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E5E1D9] focus:border-[#A58B72] focus:outline-none rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#292720] mb-1.5">
                    Admin Password
                  </label>
                  <div className="relative">
                    <input
                      type={showLoginPass ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      autoComplete="current-password"
                      className="w-full px-3.5 py-2.5 pr-11 text-sm bg-[#FAF9F6] border border-[#E5E1D9] focus:border-[#A58B72] focus:outline-none rounded-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPass((prev) => !prev)}
                      aria-label={showLoginPass ? 'Hide password' : 'Show password'}
                      title={showLoginPass ? 'Hide password' : 'Show password'}
                      className="absolute inset-y-0 right-0 px-3 flex items-center text-[#777166] hover:text-[#292720] cursor-pointer"
                    >
                      {showLoginPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                {authError && (
                  <p className="text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2 rounded-sm">
                    {authError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={authBusy}
                  className="w-full py-3 text-sm font-medium bg-[#292720] text-[#FAF9F6] hover:bg-[#3f3b31] rounded-sm cursor-pointer disabled:opacity-60"
                >
                  {authBusy ? 'Signing In...' : 'Sign In'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF9F6] min-h-[80vh] py-10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E1D9]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#A58B72]">
              Secure Management Console
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#292720]">
              PixelForge Admin Dashboard
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-4 py-2 text-xs font-medium bg-[#FFFFFF] border border-[#E5E1D9] hover:border-[#A58B72] rounded-sm cursor-pointer"
            >
              View Live Site
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#292720] text-[#FAF9F6] rounded-sm cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 py-6 border-b border-[#E5E1D9]">
          {(
            [
              ['inquiries', `Inquiries (${quotes.length + contacts.length})`],
              ['services', `Services (${content.services.length})`],
              ['portfolio', `Portfolio (${content.portfolio.length})`],
              ['blog', `Knowledge Center (${content.blogPosts.length})`],
              ['testimonials', `Testimonials (${content.testimonials.length})`],
              ['settings', 'Settings & Links'],
            ] as Array<[AdminTab, string]>
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-4 py-2 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                tab === id
                  ? 'bg-[#292720] text-[#FAF9F6] border-[#292720]'
                  : 'bg-[#FFFFFF] text-[#777166] border-[#E5E1D9] hover:border-[#A58B72]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {notice && (
          <div className="mt-6 p-3.5 bg-[#A9B4A1]/20 border border-[#A9B4A1] text-xs text-[#292720] flex items-center gap-2 rounded-sm">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{notice}</span>
          </div>
        )}
        {errorMsg && (
          <div className="mt-6 p-3.5 bg-red-50 border border-red-200 text-xs text-red-900 rounded-sm">
            {errorMsg}
          </div>
        )}

        {!isFirebaseAdmin && (
          <div className="mt-6 p-4 bg-[#F0EDE6] border border-[#A58B72]/50 rounded-sm space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#292720]">
                  Connect Google Cloud Inbox for Permanent Storage
                </p>
                <p className="text-xs text-[#777166] mt-0.5">
                  All new quote requests, PDFs, and messages are stored permanently in Cloud
                  Firestore. Sign in with Google (<code className="font-mono">aminulislam2025.skz@gmail.com</code>)
                  to view them here across deployments.
                </p>
              </div>
              <button
                type="button"
                disabled={authBusy}
                onClick={handleGoogleSignIn}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#292720] text-[#FAF9F6] hover:bg-[#3f3b31] rounded-sm cursor-pointer disabled:opacity-60 shrink-0"
              >
                <Cloud className="w-3.5 h-3.5" />
                <span>{authBusy ? 'Connecting...' : 'Connect Google Account'}</span>
              </button>
            </div>
            {hasUnauthorizedGoogleUser && (
              <div className="p-3 bg-amber-50 border border-amber-200 text-xs text-amber-950 rounded-sm flex items-center justify-between gap-3">
                <span>
                  Signed in as <strong>{firebaseUser?.email}</strong>, which is not an authorized
                  Admin email.
                </span>
                <button
                  type="button"
                  onClick={() => signOutFirebaseAdmin()}
                  className="underline font-medium cursor-pointer shrink-0"
                >
                  Switch Google Account
                </button>
              </div>
            )}
            {unauthorizedDomainHint && (
              <div className="p-3 bg-red-50 border border-red-200 text-xs text-red-900 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span>
                  Domain <code className="font-mono font-semibold">{unauthorizedDomainHint}</code>{' '}
                  must be added to Firebase Console → Authentication → Settings → Authorized domains.
                </span>
                <a
                  href="https://console.firebase.google.com/project/storied-octane-38f9p/authentication/settings"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-medium shrink-0"
                >
                  Open Firebase Auth Settings →
                </a>
              </div>
            )}
          </div>
        )}

        {/* TAB 1: INQUIRIES */}
        {tab === 'inquiries' && (() => {
          const filteredQuotes =
            inquiryFilter === 'all' ? quotes : quotes.filter((q) => q.status === inquiryFilter);
          const filteredContacts =
            inquiryFilter === 'all'
              ? contacts
              : contacts.filter((c) => c.status === inquiryFilter);

          return (
            <div className="mt-8 space-y-6">
              <div className="bg-[#FFFFFF] border border-[#E5E1D9] p-4 sm:p-5 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#A58B72]">
                    Manual Review Portal {isFirebaseAdmin ? '· Cloud Synced' : ''}
                  </p>
                  <p className="text-xs text-[#777166] mt-0.5">
                    All submitted quote forms, PDF/file attachments, and contact messages are stored
                    permanently in Cloud Firestore for manual review.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {(['all', 'new', 'reviewed', 'archived'] as const).map((statusOpt) => (
                    <button
                      key={statusOpt}
                      type="button"
                      onClick={() => setInquiryFilter(statusOpt)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-sm border capitalize cursor-pointer transition-colors ${
                        inquiryFilter === statusOpt
                          ? 'bg-[#292720] text-[#FAF9F6] border-[#292720]'
                          : 'bg-[#FAF9F6] text-[#777166] border-[#E5E1D9] hover:border-[#A58B72]'
                      }`}
                    >
                      {statusOpt}
                    </button>
                  ))}

                  <button
                    type="button"
                    disabled={refreshingInquiries}
                    onClick={async () => {
                      setRefreshingInquiries(true);
                      try {
                        await loadProtectedData();
                        showNotice('Inbox refreshed.');
                      } finally {
                        setRefreshingInquiries(false);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#FAF9F6] border border-[#E5E1D9] hover:border-[#A58B72] text-[#292720] rounded-sm cursor-pointer disabled:opacity-60"
                  >
                    <RefreshCw
                      className={`w-3.5 h-3.5 ${refreshingInquiries ? 'animate-spin' : ''}`}
                    />
                    <span>Refresh</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-[#FFFFFF] border border-[#E5E1D9] p-6 rounded-sm">
                  <h2 className="font-display text-2xl font-semibold text-[#292720] mb-4">
                    Quote Requests ({filteredQuotes.length})
                  </h2>
                  {filteredQuotes.length === 0 ? (
                    <p className="text-sm text-[#777166]">No quote inquiries found for this filter.</p>
                  ) : (
                    <div className="space-y-4">
                      {filteredQuotes.map((q) => (
                        <div key={q.id} className="p-4 bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-sm font-semibold text-[#292720]">{q.fullName}</p>
                              <p className="text-xs text-[#777166]">
                                {q.email} {q.companyName ? `· ${q.companyName}` : ''}
                              </p>
                              <p className="text-[11px] text-[#777166] mt-0.5">
                                Submitted: {new Date(q.createdAt).toLocaleString()}
                              </p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <select
                                aria-label={`Status for ${q.fullName}`}
                                value={q.status}
                                onChange={async (e) => {
                                  const next = e.target.value as 'new' | 'reviewed' | 'archived';
                                  if (q.source === 'firestore' || isFirebaseAdmin) {
                                    await updateQuoteStatusInFirestore(q.id, next);
                                  } else {
                                    await adminApi.updateQuoteStatus(q.id, next);
                                  }
                                  await loadProtectedData();
                                  showNotice('Quote status updated.');
                                }}
                                className="text-xs bg-[#FFFFFF] border border-[#E5E1D9] px-2 py-1 rounded-sm"
                              >
                                <option value="new">New</option>
                                <option value="reviewed">Reviewed</option>
                                <option value="archived">Archived</option>
                              </select>
                              {(q.source === 'firestore' || isFirebaseAdmin) && (
                                <button
                                  type="button"
                                  aria-label={`Delete quote from ${q.fullName}`}
                                  title="Delete quote"
                                  onClick={async () => {
                                    await deleteQuoteFromFirestore(
                                      q.id,
                                      q.attachment?.chunkCount || 0
                                    );
                                    await loadProtectedData();
                                    showNotice('Quote deleted from Cloud Portal.');
                                  }}
                                  className="p-1 text-red-700 bg-[#FFFFFF] border border-[#E5E1D9] hover:border-red-300 rounded-sm cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                          <p className="mt-2.5 text-xs font-medium text-[#A58B72]">{q.service}</p>
                          <p className="mt-1.5 text-xs text-[#292720] whitespace-pre-wrap">
                            {q.description}
                          </p>

                          {q.attachment && (
                            <div className="mt-3 p-2.5 bg-[#FFFFFF] border border-[#E5E1D9] rounded-sm flex items-center justify-between gap-3">
                              <div className="flex items-center gap-2 min-w-0">
                                <FileText className="w-4 h-4 text-[#A58B72] shrink-0" />
                                <div className="min-w-0">
                                  <p className="text-xs font-medium text-[#292720] truncate">
                                    {q.attachment.originalName}
                                  </p>
                                  <p className="text-[11px] text-[#777166]">
                                    {Math.max(1, Math.round(q.attachment.sizeBytes / 1024))} KB
                                  </p>
                                </div>
                              </div>
                              {q.attachment.storageSource === 'firestore' ||
                              (q.attachment.chunkCount ?? 0) > 0 ||
                              q.attachment.storedName ? (
                                <button
                                  type="button"
                                  onClick={async () => {
                                    try {
                                      if (
                                        q.attachment!.storageSource === 'firestore' ||
                                        (q.attachment!.chunkCount ?? 0) > 0
                                      ) {
                                        await downloadQuoteAttachmentFromFirestore(
                                          q.id,
                                          q.attachment!.originalName,
                                          q.attachment!.mimeType
                                        );
                                      } else {
                                        await adminApi.downloadQuoteAttachment(
                                          q.id,
                                          q.attachment!.originalName
                                        );
                                      }
                                    } catch (err) {
                                      setErrorMsg(
                                        err instanceof Error
                                          ? err.message
                                          : 'Failed to download attachment.'
                                      );
                                    }
                                  }}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#292720] text-[#FAF9F6] hover:bg-[#3f3b31] text-xs font-medium rounded-sm cursor-pointer shrink-0"
                                >
                                  <Download className="w-3.5 h-3.5" />
                                  <span>Download File</span>
                                </button>
                              ) : (
                                <span className="text-[11px] text-[#777166]">Metadata only</span>
                              )}
                            </div>
                          )}

                          <div className="mt-3 pt-2 border-t border-[#E5E1D9] flex flex-wrap items-center gap-3 text-[11px] text-[#777166]">
                            {q.budget && <span>Budget: {q.budget}</span>}
                            {q.deadline && <span>Deadline: {q.deadline}</span>}
                            <span>
                              Storage: {q.source === 'firestore' ? 'Permanent Cloud DB' : 'Server Session'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="bg-[#FFFFFF] border border-[#E5E1D9] p-6 rounded-sm">
                  <h2 className="font-display text-2xl font-semibold text-[#292720] mb-4">
                    Contact Messages ({filteredContacts.length})
                  </h2>
                  {filteredContacts.length === 0 ? (
                    <p className="text-sm text-[#777166]">No contact messages found for this filter.</p>
                  ) : (
                    <div className="space-y-4">
                      {filteredContacts.map((c) => (
                        <div key={c.id} className="p-4 bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-sm font-semibold text-[#292720]">{c.name}</p>
                              <p className="text-xs text-[#777166]">{c.email}</p>
                              <p className="text-[11px] text-[#777166] mt-0.5">
                                Submitted: {new Date(c.createdAt).toLocaleString()}
                              </p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <select
                                aria-label={`Status for ${c.name}`}
                                value={c.status}
                                onChange={async (e) => {
                                  const next = e.target.value as 'new' | 'reviewed' | 'archived';
                                  if (c.source === 'firestore' || isFirebaseAdmin) {
                                    await updateContactStatusInFirestore(c.id, next);
                                  } else {
                                    await adminApi.updateContactStatus(c.id, next);
                                  }
                                  await loadProtectedData();
                                  showNotice('Contact status updated.');
                                }}
                                className="text-xs bg-[#FFFFFF] border border-[#E5E1D9] px-2 py-1 rounded-sm"
                              >
                                <option value="new">New</option>
                                <option value="reviewed">Reviewed</option>
                                <option value="archived">Archived</option>
                              </select>
                              {(c.source === 'firestore' || isFirebaseAdmin) && (
                                <button
                                  type="button"
                                  aria-label={`Delete message from ${c.name}`}
                                  title="Delete message"
                                  onClick={async () => {
                                    await deleteContactFromFirestore(c.id);
                                    await loadProtectedData();
                                    showNotice('Message deleted from Cloud Portal.');
                                  }}
                                  className="p-1 text-red-700 bg-[#FFFFFF] border border-[#E5E1D9] hover:border-red-300 rounded-sm cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                          <p className="mt-2.5 text-xs font-medium text-[#A58B72]">{c.subject}</p>
                          <p className="mt-1.5 text-xs text-[#292720] whitespace-pre-wrap">
                            {c.message}
                          </p>
                          <div className="mt-3 pt-2 border-t border-[#E5E1D9] text-[11px] text-[#777166]">
                            Storage: {c.source === 'firestore' ? 'Permanent Cloud DB' : 'Server Session'}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })()}

        {/* TAB 2: SERVICES */}
        {tab === 'services' && (
          <div className="mt-8 space-y-6">
            {editingService && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  try {
                    const updated = isBackendAdmin
                      ? await adminApi.saveService(editingService, false)
                      : content.services.map((s) =>
                          s.slug === editingService.slug ? editingService : s
                        );
                    await persistContentChanges({ ...content, services: updated });
                    setEditingService(null);
                    showNotice('Service updated.');
                  } catch (err) {
                    setErrorMsg(err instanceof Error ? err.message : 'Save failed.');
                  }
                }}
                className="bg-[#FFFFFF] border border-[#A58B72] p-6 rounded-sm space-y-4"
              >
                <h3 className="font-display text-2xl font-semibold text-[#292720]">
                  Edit Service: {editingService.title}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium mb-1">Title</label>
                    <input
                      type="text"
                      value={editingService.title}
                      onChange={(e) =>
                        setEditingService({ ...editingService, title: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">QA Standard</label>
                    <input
                      type="text"
                      value={editingService.qaStandard}
                      onChange={(e) =>
                        setEditingService({ ...editingService, qaStandard: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Short Description</label>
                  <textarea
                    rows={2}
                    value={editingService.shortDescription}
                    onChange={(e) =>
                      setEditingService({ ...editingService, shortDescription: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Full Description</label>
                  <textarea
                    rows={3}
                    value={editingService.fullDescription}
                    onChange={(e) =>
                      setEditingService({ ...editingService, fullDescription: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-xs font-medium bg-[#292720] text-[#FAF9F6] rounded-sm cursor-pointer"
                  >
                    Save Service
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingService(null)}
                    className="px-5 py-2.5 text-xs font-medium bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {content.services.map((srv) => (
                <div
                  key={srv.slug}
                  className="bg-[#FFFFFF] border border-[#E5E1D9] p-5 rounded-sm flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="text-[11px] font-medium text-[#A58B72]">{srv.categoryLabel}</p>
                    <p className="text-sm font-semibold text-[#292720]">{srv.title}</p>
                    <p className="mt-1 text-xs text-[#777166]">{srv.shortDescription}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingService(srv)}
                    className="px-3 py-1.5 text-xs font-medium bg-[#FAF9F6] border border-[#E5E1D9] hover:border-[#A58B72] rounded-sm shrink-0 cursor-pointer"
                  >
                    Edit
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: PORTFOLIO */}
        {tab === 'portfolio' && (
          <div className="mt-8 space-y-6">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setIsNewPortfolio(true);
                  setEditingPortfolio({
                    id: '',
                    title: '',
                    category: 'AI Image Annotation',
                    sampleLabel: 'Demonstration Sample',
                    summary: '',
                    imageUrl: '/src/assets/images/annotation_street_scene_1796183710788.jpg',
                    deliverableFormat: 'COCO JSON',
                    focusAreas: ['Precision Labeling'],
                  });
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#292720] text-[#FAF9F6] rounded-sm cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Portfolio Sample</span>
              </button>
            </div>

            {editingPortfolio && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  try {
                    let updated: PortfolioItem[];
                    if (isBackendAdmin) {
                      updated = await adminApi.savePortfolioItem(editingPortfolio, isNewPortfolio);
                    } else if (isNewPortfolio) {
                      const newItem = {
                        ...editingPortfolio,
                        id: editingPortfolio.id || `pf_${Date.now().toString(36)}`,
                      };
                      updated = [newItem, ...content.portfolio];
                    } else {
                      updated = content.portfolio.map((p) =>
                        p.id === editingPortfolio.id ? editingPortfolio : p
                      );
                    }
                    await persistContentChanges({ ...content, portfolio: updated });
                    setEditingPortfolio(null);
                    showNotice('Portfolio item saved.');
                  } catch (err) {
                    setErrorMsg(err instanceof Error ? err.message : 'Save failed.');
                  }
                }}
                className="bg-[#FFFFFF] border border-[#A58B72] p-6 rounded-sm space-y-4"
              >
                <h3 className="font-display text-2xl font-semibold text-[#292720]">
                  {isNewPortfolio ? 'New Portfolio Sample' : 'Edit Portfolio Sample'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium mb-1">Title</label>
                    <input
                      type="text"
                      required
                      value={editingPortfolio.title}
                      onChange={(e) =>
                        setEditingPortfolio({ ...editingPortfolio, title: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Category</label>
                    <select
                      value={editingPortfolio.category}
                      onChange={(e) =>
                        setEditingPortfolio({
                          ...editingPortfolio,
                          category: e.target.value as PortfolioCategory,
                        })
                      }
                      className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm"
                    >
                      <option value="AI Image Annotation">AI Image Annotation</option>
                      <option value="Object Detection">Object Detection</option>
                      <option value="Image Segmentation">Image Segmentation</option>
                      <option value="E-commerce Product Listing">E-commerce Product Listing</option>
                      <option value="Product Image Editing">Product Image Editing</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Image URL</label>
                    <input
                      type="text"
                      required
                      value={editingPortfolio.imageUrl}
                      onChange={(e) =>
                        setEditingPortfolio({ ...editingPortfolio, imageUrl: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Deliverable Format</label>
                    <input
                      type="text"
                      required
                      value={editingPortfolio.deliverableFormat}
                      onChange={(e) =>
                        setEditingPortfolio({
                          ...editingPortfolio,
                          deliverableFormat: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Summary</label>
                  <textarea
                    rows={2}
                    required
                    value={editingPortfolio.summary}
                    onChange={(e) =>
                      setEditingPortfolio({ ...editingPortfolio, summary: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-xs font-medium bg-[#292720] text-[#FAF9F6] rounded-sm cursor-pointer"
                  >
                    Save Sample
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingPortfolio(null)}
                    className="px-5 py-2.5 text-xs font-medium bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {content.portfolio.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#FFFFFF] border border-[#E5E1D9] p-5 rounded-sm flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="text-[11px] font-medium text-[#A58B72]">
                      {item.category} · {item.sampleLabel}
                    </p>
                    <p className="text-sm font-semibold text-[#292720]">{item.title}</p>
                    <p className="mt-1 text-xs text-[#777166]">{item.summary}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setIsNewPortfolio(false);
                        setEditingPortfolio(item);
                      }}
                      className="px-3 py-1.5 text-xs bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${item.title}`}
                      onClick={async () => {
                        const updated = isBackendAdmin
                          ? await adminApi.deletePortfolioItem(item.id)
                          : content.portfolio.filter((p) => p.id !== item.id);
                        await persistContentChanges({ ...content, portfolio: updated });
                        showNotice('Portfolio item removed.');
                      }}
                      className="p-1.5 text-red-700 bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: BLOG */}
        {tab === 'blog' && (
          <div className="mt-8 space-y-6">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setIsNewBlog(true);
                  setEditingBlog({
                    slug: '',
                    title: '',
                    category: 'AI Image Annotation',
                    excerpt: '',
                    content: [''],
                    publishedAt: 'December 2026',
                    readTime: '4 min read',
                    seoTitle: '',
                    seoDescription: '',
                  });
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#292720] text-[#FAF9F6] rounded-sm cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Knowledge Article</span>
              </button>
            </div>

            {editingBlog && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  try {
                    let updated: BlogPost[];
                    if (isBackendAdmin) {
                      updated = await adminApi.saveBlogPost(editingBlog, isNewBlog);
                    } else if (isNewBlog) {
                      updated = [editingBlog, ...content.blogPosts];
                    } else {
                      updated = content.blogPosts.map((b) =>
                        b.slug === editingBlog.slug ? editingBlog : b
                      );
                    }
                    await persistContentChanges({ ...content, blogPosts: updated });
                    setEditingBlog(null);
                    showNotice('Article saved.');
                  } catch (err) {
                    setErrorMsg(err instanceof Error ? err.message : 'Save failed.');
                  }
                }}
                className="bg-[#FFFFFF] border border-[#A58B72] p-6 rounded-sm space-y-4"
              >
                <h3 className="font-display text-2xl font-semibold text-[#292720]">
                  {isNewBlog ? 'New Article' : `Edit Article: ${editingBlog.title}`}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium mb-1">Slug (lowercase-hyphens)</label>
                    <input
                      type="text"
                      required
                      disabled={!isNewBlog}
                      value={editingBlog.slug}
                      onChange={(e) => setEditingBlog({ ...editingBlog, slug: e.target.value })}
                      className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm disabled:opacity-60"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Category</label>
                    <select
                      value={editingBlog.category}
                      onChange={(e) =>
                        setEditingBlog({
                          ...editingBlog,
                          category: e.target.value as BlogCategory,
                        })
                      }
                      className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm"
                    >
                      <option value="AI Image Annotation">AI Image Annotation</option>
                      <option value="Computer Vision">Computer Vision</option>
                      <option value="E-commerce Tips">E-commerce Tips</option>
                      <option value="Shopify">Shopify</option>
                      <option value="Amazon Product Listing">Amazon Product Listing</option>
                      <option value="Product Image Optimization">Product Image Optimization</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Title</label>
                  <input
                    type="text"
                    required
                    value={editingBlog.title}
                    onChange={(e) =>
                      setEditingBlog({
                        ...editingBlog,
                        title: e.target.value,
                        seoTitle: editingBlog.seoTitle || `${e.target.value} | PixelForge`,
                      })
                    }
                    className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Excerpt</label>
                  <textarea
                    rows={2}
                    required
                    value={editingBlog.excerpt}
                    onChange={(e) =>
                      setEditingBlog({
                        ...editingBlog,
                        excerpt: e.target.value,
                        seoDescription: editingBlog.seoDescription || e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">
                    Article Body (separate paragraphs with blank lines)
                  </label>
                  <textarea
                    rows={6}
                    required
                    value={editingBlog.content.join('\n\n')}
                    onChange={(e) =>
                      setEditingBlog({
                        ...editingBlog,
                        content: e.target.value
                          .split(/\n\s*\n/)
                          .map((p) => p.trim())
                          .filter(Boolean),
                      })
                    }
                    className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-xs font-medium bg-[#292720] text-[#FAF9F6] rounded-sm cursor-pointer"
                  >
                    Save Article
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingBlog(null)}
                    className="px-5 py-2.5 text-xs font-medium bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {content.blogPosts.map((post) => (
                <div
                  key={post.slug}
                  className="bg-[#FFFFFF] border border-[#E5E1D9] p-5 rounded-sm flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="text-[11px] font-medium text-[#A58B72]">
                      {post.category} · {post.publishedAt}
                    </p>
                    <p className="text-sm font-semibold text-[#292720]">{post.title}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setIsNewBlog(false);
                        setEditingBlog(post);
                      }}
                      className="px-3 py-1.5 text-xs bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${post.title}`}
                      onClick={async () => {
                        const updated = isBackendAdmin
                          ? await adminApi.deleteBlogPost(post.slug)
                          : content.blogPosts.filter((b) => b.slug !== post.slug);
                        await persistContentChanges({ ...content, blogPosts: updated });
                        showNotice('Article deleted.');
                      }}
                      className="p-1.5 text-red-700 bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: TESTIMONIALS */}
        {tab === 'testimonials' && (
          <div className="mt-8 space-y-6">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setIsNewTestimonial(true);
                  setEditingTestimonial({
                    id: '',
                    quote: '',
                    clientName: '',
                    clientRole: '',
                    company: '',
                    isPlaceholder: false,
                  });
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#292720] text-[#FAF9F6] rounded-sm cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Verified Testimonial</span>
              </button>
            </div>

            {editingTestimonial && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  try {
                    let updated: TestimonialItem[];
                    if (isBackendAdmin) {
                      updated = await adminApi.saveTestimonial(
                        editingTestimonial,
                        isNewTestimonial
                      );
                    } else if (isNewTestimonial) {
                      const item = {
                        ...editingTestimonial,
                        id: editingTestimonial.id || `tm_${Date.now().toString(36)}`,
                      };
                      updated = [item, ...content.testimonials];
                    } else {
                      updated = content.testimonials.map((t) =>
                        t.id === editingTestimonial.id ? editingTestimonial : t
                      );
                    }
                    await persistContentChanges({ ...content, testimonials: updated });
                    setEditingTestimonial(null);
                    showNotice('Testimonial saved.');
                  } catch (err) {
                    setErrorMsg(err instanceof Error ? err.message : 'Save failed.');
                  }
                }}
                className="bg-[#FFFFFF] border border-[#A58B72] p-6 rounded-sm space-y-4"
              >
                <h3 className="font-display text-2xl font-semibold text-[#292720]">
                  {isNewTestimonial ? 'Add Testimonial' : 'Edit Testimonial'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium mb-1">Client Name</label>
                    <input
                      type="text"
                      required
                      value={editingTestimonial.clientName}
                      onChange={(e) =>
                        setEditingTestimonial({
                          ...editingTestimonial,
                          clientName: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Role</label>
                    <input
                      type="text"
                      required
                      value={editingTestimonial.clientRole}
                      onChange={(e) =>
                        setEditingTestimonial({
                          ...editingTestimonial,
                          clientRole: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Company</label>
                    <input
                      type="text"
                      required
                      value={editingTestimonial.company}
                      onChange={(e) =>
                        setEditingTestimonial({
                          ...editingTestimonial,
                          company: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Client Feedback</label>
                  <textarea
                    rows={3}
                    required
                    value={editingTestimonial.quote}
                    onChange={(e) =>
                      setEditingTestimonial({ ...editingTestimonial, quote: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm"
                  />
                </div>
                <label className="inline-flex items-center gap-2 text-xs text-[#777166]">
                  <input
                    type="checkbox"
                    checked={editingTestimonial.isPlaceholder}
                    onChange={(e) =>
                      setEditingTestimonial({
                        ...editingTestimonial,
                        isPlaceholder: e.target.checked,
                      })
                    }
                  />
                  <span>Mark as Editable Placeholder</span>
                </label>
                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-xs font-medium bg-[#292720] text-[#FAF9F6] rounded-sm cursor-pointer"
                  >
                    Save Testimonial
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingTestimonial(null)}
                    className="px-5 py-2.5 text-xs font-medium bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {content.testimonials.map((t) => (
                <div
                  key={t.id}
                  className="bg-[#FFFFFF] border border-[#E5E1D9] p-5 rounded-sm flex flex-col justify-between gap-4"
                >
                  <div>
                    <p className="text-[11px] font-medium text-[#A58B72]">
                      {t.isPlaceholder ? 'Placeholder Card' : 'Verified Client'}
                    </p>
                    <p className="mt-1 text-xs text-[#292720]">{t.quote}</p>
                    <p className="mt-3 text-xs font-semibold text-[#292720]">{t.clientName}</p>
                    <p className="text-[11px] text-[#777166]">
                      {t.clientRole} · {t.company}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIsNewTestimonial(false);
                        setEditingTestimonial(t);
                      }}
                      className="px-3 py-1.5 text-xs bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete testimonial by ${t.clientName}`}
                      onClick={async () => {
                        const updated = isBackendAdmin
                          ? await adminApi.deleteTestimonial(t.id)
                          : content.testimonials.filter((item) => item.id !== t.id);
                        await persistContentChanges({ ...content, testimonials: updated });
                        showNotice('Testimonial removed.');
                      }}
                      className="p-1.5 text-red-700 bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: SITE SETTINGS */}
        {tab === 'settings' && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                try {
                  const updated = isBackendAdmin
                    ? await adminApi.updateSettings(settingsForm)
                    : settingsForm;
                  await persistContentChanges({ ...content, settings: updated });
                  showNotice('Site settings & Upwork links saved.');
                } catch (err) {
                  setErrorMsg(err instanceof Error ? err.message : 'Failed to save settings.');
                }
              }}
              className="lg:col-span-8 bg-[#FFFFFF] border border-[#E5E1D9] p-6 sm:p-8 rounded-sm space-y-5"
            >
              <h2 className="font-display text-2xl font-semibold text-[#292720]">
                Contact, Upwork &amp; Profile Settings
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium mb-1">Brand Name</label>
                  <input
                    type="text"
                    value={settingsForm.brandName}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, brandName: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Business Email</label>
                  <input
                    type="email"
                    value={settingsForm.contactEmail}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, contactEmail: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium mb-1">Upwork Profile URL</label>
                  <input
                    type="url"
                    value={settingsForm.upworkUrl}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, upworkUrl: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium mb-1">LinkedIn Profile URL</label>
                  <input
                    type="url"
                    value={settingsForm.linkedinUrl || ''}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, linkedinUrl: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">
                    WhatsApp Phone Number (Optional — hides button if blank)
                  </label>
                  <input
                    type="text"
                    placeholder="+8801XXXXXXXXX"
                    value={settingsForm.whatsappNumber}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Freelancer Name</label>
                  <input
                    type="text"
                    value={settingsForm.freelancerName}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, freelancerName: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium mb-1">Freelancer Title</label>
                  <input
                    type="text"
                    value={settingsForm.freelancerTitle}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, freelancerTitle: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium mb-1">Freelancer Bio</label>
                  <textarea
                    rows={3}
                    value={settingsForm.freelancerBio}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, freelancerBio: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium mb-1">Tagline</label>
                  <input
                    type="text"
                    value={settingsForm.tagline}
                    onChange={(e) => setSettingsForm({ ...settingsForm, tagline: e.target.value })}
                    className="w-full px-3 py-2 text-sm bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="px-6 py-3 text-xs font-medium bg-[#292720] text-[#FAF9F6] rounded-sm cursor-pointer"
              >
                Save Settings
              </button>
            </form>

            <div className="lg:col-span-4 space-y-6">
              <div className="bg-[#FFFFFF] border border-[#E5E1D9] p-6 rounded-sm space-y-3">
                <h3 className="font-display text-2xl font-semibold text-[#292720]">
                  Inquiry Storage &amp; Cloud Sync
                </h3>
                <p className="text-xs text-[#777166]">
                  Portal Inbox:{' '}
                  <strong className="text-[#292720]">
                    Active (Permanent Cloud Firestore Database)
                  </strong>
                </p>
                <p className="text-xs text-[#777166]">
                  Auto-Email Relay:{' '}
                  <strong className="text-[#292720]">
                    {status.emailConfigured ? `Active (${status.emailProvider})` : 'Manual Review Mode'}
                  </strong>
                </p>
                <p className="text-xs text-[#777166] leading-relaxed">
                  All submitted quotes, contact messages, and PDF/file attachments are saved
                  permanently in Cloud Firestore so they remain available across restarts, cold
                  starts, and deployments.
                </p>
              </div>

              <div className="bg-[#FFFFFF] border border-[#E5E1D9] p-6 rounded-sm space-y-4">
                <h3 className="font-display text-2xl font-semibold text-[#292720]">
                  Admin Password
                </h3>
                {status.configuredViaEnv ? (
                  <p className="text-xs text-[#777166] leading-relaxed">
                    Managed via <code className="font-mono">ADMIN_PASSCODE</code> in server
                    secrets. Update it directly in Settings → Secrets.
                  </p>
                ) : (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setErrorMsg(null);
                      const res = await adminApi.changePassword(newAdminPass);
                      if (!res.ok) {
                        setErrorMsg(res.error || 'Could not update password.');
                        return;
                      }
                      setNewAdminPass('');
                      showNotice('Admin password updated securely.');
                    }}
                    className="space-y-3"
                  >
                    <div>
                      <label className="block text-xs font-medium mb-1">
                        New Admin Password (min 8 chars)
                      </label>
                      <div className="relative">
                        <input
                          type={showNewAdminPass ? 'text' : 'password'}
                          required
                          minLength={8}
                          value={newAdminPass}
                          onChange={(e) => setNewAdminPass(e.target.value)}
                          autoComplete="new-password"
                          className="w-full px-3 py-2 pr-10 text-sm bg-[#FAF9F6] border border-[#E5E1D9] rounded-sm"
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewAdminPass((prev) => !prev)}
                          aria-label={showNewAdminPass ? 'Hide password' : 'Show password'}
                          title={showNewAdminPass ? 'Hide password' : 'Show password'}
                          className="absolute inset-y-0 right-0 px-2.5 flex items-center text-[#777166] hover:text-[#292720] cursor-pointer"
                        >
                          {showNewAdminPass ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2 text-xs font-medium bg-[#292720] text-[#FAF9F6] rounded-sm cursor-pointer"
                    >
                      Update Password
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
