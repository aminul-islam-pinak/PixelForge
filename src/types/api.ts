export type ServiceCategory = 'ai-annotation' | 'ecommerce';

export interface ServiceItem {
  slug: string;
  title: string;
  category: ServiceCategory;
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  deliverables: string[];
  formatsOrPlatforms: string[];
  useCases: string[];
  qaStandard: string;
}

export type PortfolioCategory =
  | 'AI Image Annotation'
  | 'Object Detection'
  | 'Image Segmentation'
  | 'E-commerce Product Listing'
  | 'Product Image Editing';

export interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  sampleLabel: string;
  summary: string;
  imageUrl: string;
  secondaryImageUrl?: string;
  deliverableFormat: string;
  focusAreas: string[];
}

export type BlogCategory =
  | 'AI Image Annotation'
  | 'Computer Vision'
  | 'E-commerce Tips'
  | 'Shopify'
  | 'Amazon Product Listing'
  | 'Product Image Optimization';

export interface BlogPost {
  slug: string;
  title: string;
  category: BlogCategory;
  excerpt: string;
  content: string[];
  publishedAt: string;
  readTime: string;
  featured?: boolean;
  seoTitle: string;
  seoDescription: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  clientRole: string;
  company: string;
  isPlaceholder: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SiteSettings {
  brandName: string;
  tagline: string;
  contactEmail: string;
  upworkUrl: string;
  linkedinUrl: string;
  whatsappNumber: string;
  freelancerName: string;
  freelancerTitle: string;
  freelancerBio: string;
  freelancerAvatarUrl: string;
}

export interface PublicContentPayload {
  settings: SiteSettings;
  services: ServiceItem[];
  portfolio: PortfolioItem[];
  blogPosts: BlogPost[];
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
}

export interface QuoteInquiry {
  id: string;
  fullName: string;
  email: string;
  companyName?: string;
  service: string;
  description: string;
  budget?: string;
  deadline?: string;
  attachment?: {
    originalName: string;
    storedName?: string;
    chunkCount?: number;
    storageSource?: 'firestore' | 'local';
    mimeType: string;
    sizeBytes: number;
  };
  emailDelivered: boolean;
  emailProvider: string;
  status: 'new' | 'reviewed' | 'archived';
  createdAt: string;
  source?: 'firestore' | 'local';
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  emailDelivered: boolean;
  emailProvider: string;
  status: 'new' | 'reviewed' | 'archived';
  createdAt: string;
  source?: 'firestore' | 'local';
}

export interface SubmissionResponse {
  ok: boolean;
  id?: string;
  savedToInbox?: boolean;
  emailDelivered?: boolean;
  emailProvider?: string;
  emailNotice?: string;
  error?: string;
}

export interface AdminStatusResponse {
  ok: boolean;
  needsSetup: boolean;
  configuredViaEnv: boolean;
  authenticated: boolean;
  emailConfigured?: boolean;
  emailProvider?: string;
}
