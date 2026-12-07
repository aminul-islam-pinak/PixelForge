import {
  AdminStatusResponse,
  BlogPost,
  ContactSubmission,
  PortfolioItem,
  PublicContentPayload,
  QuoteInquiry,
  ServiceItem,
  SiteSettings,
  SubmissionResponse,
  TestimonialItem,
} from '../types/api';

import {
  fetchSiteContentFromFirestore,
  submitContactToFirestore,
  submitQuoteToFirestore,
} from './firestoreStore';

// Admin Bearer token kept strictly in JS memory (never persisted in localStorage/sessionStorage)
let adminBearerToken: string | null = null;

export function setAdminToken(token: string | null): void {
  adminBearerToken = token;
}

export function getAdminToken(): string | null {
  return adminBearerToken;
}

async function parseJsonSafe<T>(res: Response): Promise<T> {
  const text = await res.text();
  try {
    return JSON.parse(text) as T;
  } catch {
    throw new Error('Unexpected response from server.');
  }
}

function authHeaders(extra?: Record<string, string>): Record<string, string> {
  const headers: Record<string, string> = { ...extra };
  if (adminBearerToken) {
    headers.Authorization = `Bearer ${adminBearerToken}`;
  }
  return headers;
}

export async function fetchPublicContent(): Promise<PublicContentPayload> {
  const [apiResult, firestoreResult] = await Promise.allSettled([
    fetch('/api/content').then(async (res) => {
      const json = await parseJsonSafe<{
        ok: boolean;
        data?: PublicContentPayload;
        error?: string;
      }>(res);
      if (!res.ok || !json.ok || !json.data) {
        throw new Error(json.error || 'Failed to load site content.');
      }
      return json.data;
    }),
    fetchSiteContentFromFirestore(),
  ]);

  const apiData = apiResult.status === 'fulfilled' ? apiResult.value : null;
  const fsData = firestoreResult.status === 'fulfilled' ? firestoreResult.value : null;

  if (fsData && apiData) {
    return {
      settings: { ...apiData.settings, ...(fsData.settings || {}) },
      services: fsData.services.length > 0 ? fsData.services : apiData.services,
      portfolio: fsData.portfolio.length > 0 ? fsData.portfolio : apiData.portfolio,
      blogPosts: fsData.blogPosts.length > 0 ? fsData.blogPosts : apiData.blogPosts,
      testimonials:
        fsData.testimonials.length > 0 ? fsData.testimonials : apiData.testimonials,
      faqs: fsData.faqs.length > 0 ? fsData.faqs : apiData.faqs,
    };
  }

  if (fsData) return fsData;
  if (apiData) return apiData;

  throw new Error(
    apiResult.status === 'rejected' && apiResult.reason instanceof Error
      ? apiResult.reason.message
      : 'Failed to load site content.'
  );
}

export async function submitQuoteForm(formData: FormData): Promise<SubmissionResponse> {
  const website = String(formData.get('website') || '');
  if (website.trim().length > 0) {
    return { ok: false, error: 'Spam verification failed.' };
  }

  const rawAttachment = formData.get('attachment');
  const attachmentFile = rawAttachment instanceof File && rawAttachment.size > 0 ? rawAttachment : null;

  return submitQuoteToFirestore(
    {
      fullName: String(formData.get('fullName') || ''),
      email: String(formData.get('email') || ''),
      companyName: String(formData.get('companyName') || ''),
      service: String(formData.get('service') || ''),
      description: String(formData.get('description') || ''),
      budget: String(formData.get('budget') || ''),
      deadline: String(formData.get('deadline') || ''),
    },
    attachmentFile
  );
}

export async function submitContactForm(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}): Promise<SubmissionResponse> {
  if (payload.website.trim().length > 0) {
    return { ok: false, error: 'Spam verification failed.' };
  }

  return submitContactToFirestore({
    name: payload.name,
    email: payload.email,
    subject: payload.subject,
    message: payload.message,
  });
}

export const adminApi = {
  async getStatus(): Promise<AdminStatusResponse> {
    const res = await fetch('/api/admin/status', {
      headers: authHeaders(),
    });
    return parseJsonSafe<AdminStatusResponse>(res);
  },

  async setupAccount(
    username: string,
    password: string
  ): Promise<{ ok: boolean; token?: string; error?: string }> {
    const res = await fetch('/api/admin/setup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    const json = await parseJsonSafe<{ ok: boolean; token?: string; error?: string }>(res);
    if (json.ok && json.token) {
      setAdminToken(json.token);
    }
    return json;
  },

  async login(
    username: string,
    password: string
  ): Promise<{ ok: boolean; token?: string; error?: string }> {
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    const json = await parseJsonSafe<{ ok: boolean; token?: string; error?: string }>(res);
    if (json.ok && json.token) {
      setAdminToken(json.token);
    }
    return json;
  },

  logout(): void {
    setAdminToken(null);
  },

  async changePassword(password: string): Promise<{ ok: boolean; error?: string }> {
    const res = await fetch('/api/admin/change-password', {
      method: 'POST',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ password }),
    });
    return parseJsonSafe<{ ok: boolean; error?: string }>(res);
  },

  async getInquiries(): Promise<{ quotes: QuoteInquiry[]; contacts: ContactSubmission[] }> {
    const res = await fetch('/api/admin/inquiries', {
      headers: authHeaders(),
    });
    const json = await parseJsonSafe<{
      ok: boolean;
      quotes?: QuoteInquiry[];
      contacts?: ContactSubmission[];
      error?: string;
    }>(res);
    if (!res.ok || !json.ok) throw new Error(json.error || 'Failed to load inquiries.');
    return { quotes: json.quotes || [], contacts: json.contacts || [] };
  },

  async downloadQuoteAttachment(quoteId: string, filename: string): Promise<void> {
    const res = await fetch(`/api/admin/quotes/${encodeURIComponent(quoteId)}/attachment`, {
      headers: authHeaders(),
    });
    if (!res.ok) {
      const json = await parseJsonSafe<{ error?: string }>(res).catch(() => ({ error: undefined }));
      throw new Error(json.error || 'Attachment file could not be downloaded.');
    }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  },

  async updateQuoteStatus(id: string, status: 'new' | 'reviewed' | 'archived'): Promise<void> {
    const res = await fetch(`/api/admin/quotes/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ status }),
    });
    const json = await parseJsonSafe<{ ok: boolean; error?: string }>(res);
    if (!res.ok || !json.ok) throw new Error(json.error || 'Failed to update quote status.');
  },

  async updateContactStatus(id: string, status: 'new' | 'reviewed' | 'archived'): Promise<void> {
    const res = await fetch(`/api/admin/contacts/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ status }),
    });
    const json = await parseJsonSafe<{ ok: boolean; error?: string }>(res);
    if (!res.ok || !json.ok) throw new Error(json.error || 'Failed to update contact status.');
  },

  async updateSettings(settings: SiteSettings): Promise<SiteSettings> {
    const res = await fetch('/api/admin/settings', {
      method: 'PUT',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(settings),
    });
    const json = await parseJsonSafe<{ ok: boolean; settings?: SiteSettings; error?: string }>(res);
    if (!res.ok || !json.ok || !json.settings) throw new Error(json.error || 'Failed to save settings.');
    return json.settings;
  },

  async saveService(service: ServiceItem, isNew: boolean): Promise<ServiceItem[]> {
    const url = isNew
      ? '/api/admin/services'
      : `/api/admin/services/${encodeURIComponent(service.slug)}`;
    const res = await fetch(url, {
      method: isNew ? 'POST' : 'PUT',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(service),
    });
    const json = await parseJsonSafe<{ ok: boolean; services?: ServiceItem[]; error?: string }>(res);
    if (!res.ok || !json.ok || !json.services) throw new Error(json.error || 'Failed to save service.');
    return json.services;
  },

  async deleteService(slug: string): Promise<ServiceItem[]> {
    const res = await fetch(`/api/admin/services/${encodeURIComponent(slug)}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    const json = await parseJsonSafe<{ ok: boolean; services?: ServiceItem[]; error?: string }>(res);
    if (!res.ok || !json.ok || !json.services) throw new Error(json.error || 'Failed to delete service.');
    return json.services;
  },

  async savePortfolioItem(item: PortfolioItem, isNew: boolean): Promise<PortfolioItem[]> {
    const url = isNew
      ? '/api/admin/portfolio'
      : `/api/admin/portfolio/${encodeURIComponent(item.id)}`;
    const res = await fetch(url, {
      method: isNew ? 'POST' : 'PUT',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(item),
    });
    const json = await parseJsonSafe<{ ok: boolean; portfolio?: PortfolioItem[]; error?: string }>(res);
    if (!res.ok || !json.ok || !json.portfolio) throw new Error(json.error || 'Failed to save portfolio item.');
    return json.portfolio;
  },

  async deletePortfolioItem(id: string): Promise<PortfolioItem[]> {
    const res = await fetch(`/api/admin/portfolio/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    const json = await parseJsonSafe<{ ok: boolean; portfolio?: PortfolioItem[]; error?: string }>(res);
    if (!res.ok || !json.ok || !json.portfolio) throw new Error(json.error || 'Failed to delete portfolio item.');
    return json.portfolio;
  },

  async saveBlogPost(post: BlogPost, isNew: boolean): Promise<BlogPost[]> {
    const url = isNew
      ? '/api/admin/blog'
      : `/api/admin/blog/${encodeURIComponent(post.slug)}`;
    const res = await fetch(url, {
      method: isNew ? 'POST' : 'PUT',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(post),
    });
    const json = await parseJsonSafe<{ ok: boolean; blogPosts?: BlogPost[]; error?: string }>(res);
    if (!res.ok || !json.ok || !json.blogPosts) throw new Error(json.error || 'Failed to save article.');
    return json.blogPosts;
  },

  async deleteBlogPost(slug: string): Promise<BlogPost[]> {
    const res = await fetch(`/api/admin/blog/${encodeURIComponent(slug)}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    const json = await parseJsonSafe<{ ok: boolean; blogPosts?: BlogPost[]; error?: string }>(res);
    if (!res.ok || !json.ok || !json.blogPosts) throw new Error(json.error || 'Failed to delete article.');
    return json.blogPosts;
  },

  async saveTestimonial(item: TestimonialItem, isNew: boolean): Promise<TestimonialItem[]> {
    const url = isNew
      ? '/api/admin/testimonials'
      : `/api/admin/testimonials/${encodeURIComponent(item.id)}`;
    const res = await fetch(url, {
      method: isNew ? 'POST' : 'PUT',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(item),
    });
    const json = await parseJsonSafe<{
      ok: boolean;
      testimonials?: TestimonialItem[];
      error?: string;
    }>(res);
    if (!res.ok || !json.ok || !json.testimonials)
      throw new Error(json.error || 'Failed to save testimonial.');
    return json.testimonials;
  },

  async deleteTestimonial(id: string): Promise<TestimonialItem[]> {
    const res = await fetch(`/api/admin/testimonials/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    const json = await parseJsonSafe<{
      ok: boolean;
      testimonials?: TestimonialItem[];
      error?: string;
    }>(res);
    if (!res.ok || !json.ok || !json.testimonials)
      throw new Error(json.error || 'Failed to delete testimonial.');
    return json.testimonials;
  },
};
