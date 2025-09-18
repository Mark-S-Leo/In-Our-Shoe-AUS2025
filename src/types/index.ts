import { ReactNode } from 'react';

// Language types
export type Language = 'en' | 'th';

export type MultilingualText = Record<Language, string>;

export type MultilingualContent = Partial<Record<Language, string>>;

// Story types
export interface Story {
  id: string;
  slug: MultilingualText;
  title: MultilingualText;
  excerpt: MultilingualText;
  content: MultilingualContent;
  featuredImage?: Image;
  images: Image[];
  audioDescription?: Audio;
  author: {
    name: string;
    bio?: MultilingualText;
    photo?: Image;
    anonymized: boolean;
  };
  tags: string[];
  category: StoryCategory;
  themes: StoryTheme[];
  location?: {
    city: MultilingualText;
    province: MultilingualText;
    country: string;
  };
  accessibilityNotes: MultilingualContent;
  contentWarnings?: string[];
  readingLevel: 'basic' | 'intermediate' | 'advanced';
  estimatedReadTime: number;
  status: 'draft' | 'review' | 'published' | 'archived';
  publishedAt?: Date;
  updatedAt: Date;
  createdAt: Date;
  metaDescription: MultilingualText;
  keywords: string[];
  featured: boolean;
  featuredOrder?: number;
}

export type StoryCategory = 
  | 'personal-experience'
  | 'workplace'
  | 'education'
  | 'accessibility'
  | 'advocacy'
  | 'daily-life'
  | 'family'
  | 'healthcare';

export type StoryTheme = 
  | 'barriers'
  | 'solutions'
  | 'success'
  | 'awareness'
  | 'inclusion'
  | 'technology'
  | 'community'
  | 'policy';

// Event types
export interface Event {
  id: string;
  slug: MultilingualText;
  title: MultilingualText;
  description: MultilingualContent;
  shortDescription: MultilingualText;
  startDate: Date;
  endDate?: Date;
  timezone: string;
  isAllDay: boolean;
  location: {
    type: 'physical' | 'virtual' | 'hybrid';
    venue?: MultilingualText;
    address?: {
      street: string;
      city: string;
      province: string;
      postalCode: string;
      country: string;
    };
    virtualLink?: string;
    accessibilityInfo: MultilingualText;
  };
  featuredImage?: Image;
  images: Image[];
  videos: Video[];
  resources: Resource[];
  registration?: {
    required: boolean;
    link: string;
    deadline?: Date;
    capacity?: number;
    fee?: {
      amount: number;
      currency: string;
      scholarshipAvailable: boolean;
    };
  };
  category: EventCategory;
  tags: string[];
  targetAudience: string[];
  status: 'draft' | 'published' | 'cancelled' | 'completed';
  publishedAt?: Date;
  updatedAt: Date;
  createdAt: Date;
  metaDescription: MultilingualText;
  keywords: string[];
  accessibilityFeatures: AccessibilityFeature[];
  interpreterServices: string[];
  accommodations: MultilingualText;
}

export type EventCategory = 
  | 'workshop'
  | 'seminar'
  | 'award'
  | 'milestone'
  | 'community'
  | 'fundraiser'
  | 'awareness'
  | 'training';

export type AccessibilityFeature = 
  | 'wheelchair-accessible'
  | 'sign-language'
  | 'audio-description'
  | 'large-print'
  | 'closed-captions'
  | 'assistive-listening'
  | 'accessible-parking'
  | 'accessible-restrooms';

// Team types
export interface TeamMember {
  id: string;
  slug: string;
  name: string;
  preferredName?: string;
  pronouns?: string;
  role: MultilingualText;
  department?: string;
  bio: MultilingualContent;
  expertise: string[];
  languages: Language[];
  photo?: Image;
  alternativePhoto?: Image;
  email?: string;
  phone?: string;
  website?: string;
  social: SocialLinks;
  isLeader: boolean;
  isPublic: boolean;
  joinDate: Date;
  order: number;
  accessibilityNote?: MultilingualText;
  status: 'active' | 'alumni' | 'advisor';
  updatedAt: Date;
  createdAt: Date;
}

export interface SocialLinks {
  linkedin?: string;
  twitter?: string;
  facebook?: string;
  instagram?: string;
  github?: string;
  orcid?: string;
  personalWebsite?: string;
}

// Media types
export interface Image {
  id: string;
  url: string;
  filename: string;
  alt: MultilingualText;
  caption?: MultilingualText;
  longDescription?: MultilingualContent;
  width: number;
  height: number;
  fileSize: number;
  mimeType: string;
  sizes: {
    thumbnail: string;
    small: string;
    medium: string;
    large: string;
    original: string;
  };
  isDecorative: boolean;
  hasText: boolean;
  textContent?: string;
  colorDescription?: MultilingualText;
  photographer?: string;
  license: string;
  source?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Video {
  id: string;
  url: string;
  filename: string;
  title: MultilingualText;
  description: MultilingualContent;
  duration: number;
  width: number;
  height: number;
  fileSize: number;
  mimeType: string;
  captions: Caption[];
  audioDescription?: string;
  transcript: MultilingualContent;
  signLanguage?: string;
  thumbnail: Image;
  creator?: string;
  license: string;
  source?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Caption {
  language: Language;
  url: string;
  label: string;
  isDefault: boolean;
}

export interface Audio {
  id: string;
  url: string;
  filename: string;
  title: MultilingualText;
  description?: MultilingualContent;
  duration: number;
  fileSize: number;
  mimeType: string;
  transcript: MultilingualContent;
  creator?: string;
  license: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Resource {
  id: string;
  title: MultilingualText;
  description?: MultilingualText;
  type: 'pdf' | 'doc' | 'image' | 'video' | 'audio' | 'link' | 'other';
  url: string;
  downloadable: boolean;
  fileSize?: number;
  language: Language[];
  accessibleVersion?: string;
  alternativeFormats: AlternativeFormat[];
  createdAt: Date;
  updatedAt: Date;
}

export interface AlternativeFormat {
  type: 'large-print' | 'braille' | 'audio' | 'easy-read' | 'sign-language';
  url: string;
  description: MultilingualText;
}

// Page types
export interface PageContent {
  id: string;
  slug: string;
  title: MultilingualText;
  content: MultilingualContent;
  excerpt?: MultilingualText;
  featuredImage?: Image;
  images: Image[];
  parentPage?: string;
  menuOrder?: number;
  showInNavigation: boolean;
  metaDescription: MultilingualText;
  metaTitle?: MultilingualText;
  keywords: string[];
  canonicalUrl?: string;
  accessibilityNotes?: MultilingualText;
  altNavigation?: MultilingualText;
  status: 'draft' | 'published' | 'private';
  publishedAt?: Date;
  updatedAt: Date;
  createdAt: Date;
  template: 'default' | 'landing' | 'about' | 'contact';
  features: PageFeature[];
}

export type PageFeature = 
  | 'contact-form'
  | 'newsletter-signup'
  | 'social-sharing'
  | 'breadcrumbs'
  | 'table-of-contents'
  | 'print-version';

// Site configuration
export interface SiteConfig {
  siteName: MultilingualText;
  tagline: MultilingualText;
  description: MultilingualText;
  logo: Image;
  favicon: string;
  primaryColor: string;
  secondaryColor: string;
  defaultLanguage: Language;
  supportedLanguages: Language[];
  contactEmail: string;
  phone?: string;
  address?: {
    street: string;
    city: string;
    province: string;
    postalCode: string;
    country: string;
  };
  social: SocialLinks;
  socialImage: Image;
  twitterHandle?: string;
  facebookAppId?: string;
  features: {
    newsletter: boolean;
    donations: boolean;
    events: boolean;
    blog: boolean;
    gameDemo: boolean;
  };
  analytics: {
    googleAnalyticsId?: string;
    plausibleDomain?: string;
    fathomSiteId?: string;
  };
  accessibilityStatement: MultilingualContent;
  accessibilityContact: string;
  updatedAt: Date;
}

// Navigation
export interface NavigationItem {
  id: string;
  label: MultilingualText;
  url: string;
  order: number;
  parent?: string;
  children?: NavigationItem[];
  ariaLabel?: MultilingualText;
  description?: MultilingualText;
  showInMainNav: boolean;
  showInFooter: boolean;
  showInMobile: boolean;
  isExternal: boolean;
  requiresAuth: boolean;
  highlightAsNew: boolean;
  updatedAt: Date;
}

// API types
export interface SearchResult {
  type: 'story' | 'event' | 'page' | 'team';
  id: string;
  title: string;
  excerpt: string;
  url: string;
  relevance: number;
}

// Form types
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  accessibility?: string;
  newsletter?: boolean;
}

export interface StorySubmissionData {
  title: string;
  content: string;
  authorName: string;
  authorBio?: string;
  anonymize: boolean;
  category: StoryCategory;
  themes: StoryTheme[];
  location?: {
    city: string;
    province: string;
  };
  contentWarnings?: string[];
  accessibilityNotes?: string;
  email: string;
}

// Component prop types
export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  children: ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  ariaLabel?: string;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
}

// Hook types
export interface UseLocalStorageResult<T> {
  value: T;
  setValue: (value: T | ((val: T) => T)) => void;
  removeValue: () => void;
}

export interface UseMediaQueryResult {
  matches: boolean;
}

// Error types
export interface ApiError {
  message: string;
  code: string;
  field?: string;
  details?: Record<string, unknown>;
}

export interface ValidationError {
  field: string;
  message: string;
  code: string;
}
