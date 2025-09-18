# Content Model & Data Architecture

## Overview

The InOurShoes website content model is designed to support bilingual content (English/Thai), accessibility features, and easy content management. All content types include metadata for SEO, accessibility, and internationalization.

## Core Data Types

### Language Support

```typescript
type Language = 'en' | 'th';

type MultilingualText = Record<Language, string>;

type MultilingualContent = {
  [K in Language]?: string;
};
```

## Content Types

### 1. Story

Stories are the heart of the InOurShoes project - personal experiences and testimonials from people with disabilities.

```typescript
interface Story {
  // Identifiers
  id: string;
  slug: MultilingualText;
  
  // Content
  title: MultilingualText;
  excerpt: MultilingualText;
  content: MultilingualContent; // Rich text/Markdown
  
  // Media
  featuredImage?: Image;
  images: Image[];
  audioDescription?: Audio;
  
  // Metadata
  author: {
    name: string;
    bio?: MultilingualText;
    photo?: Image;
    anonymized: boolean;
  };
  
  // Categorization
  tags: string[];
  category: StoryCategory;
  themes: StoryTheme[];
  location?: {
    city: MultilingualText;
    province: MultilingualText;
    country: string;
  };
  
  // Accessibility
  accessibilityNotes: MultilingualContent;
  contentWarnings?: string[];
  readingLevel: 'basic' | 'intermediate' | 'advanced';
  estimatedReadTime: number; // in minutes
  
  // Publishing
  status: 'draft' | 'review' | 'published' | 'archived';
  publishedAt?: Date;
  updatedAt: Date;
  createdAt: Date;
  
  // SEO
  metaDescription: MultilingualText;
  keywords: string[];
  
  // Featured content
  featured: boolean;
  featuredOrder?: number;
}

type StoryCategory = 
  | 'personal-experience'
  | 'workplace'
  | 'education'
  | 'accessibility'
  | 'advocacy'
  | 'daily-life'
  | 'family'
  | 'healthcare';

type StoryTheme = 
  | 'barriers'
  | 'solutions'
  | 'success'
  | 'awareness'
  | 'inclusion'
  | 'technology'
  | 'community'
  | 'policy';
```

### 2. Event

Events include workshops, awards, milestones, and community gatherings.

```typescript
interface Event {
  // Identifiers
  id: string;
  slug: MultilingualText;
  
  // Content
  title: MultilingualText;
  description: MultilingualContent;
  shortDescription: MultilingualText;
  
  // Scheduling
  startDate: Date;
  endDate?: Date;
  timezone: string;
  isAllDay: boolean;
  
  // Location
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
  
  // Media
  featuredImage?: Image;
  images: Image[];
  videos: Video[];
  
  // Resources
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
  
  // Categorization
  category: EventCategory;
  tags: string[];
  targetAudience: string[];
  
  // Publishing
  status: 'draft' | 'published' | 'cancelled' | 'completed';
  publishedAt?: Date;
  updatedAt: Date;
  createdAt: Date;
  
  // SEO
  metaDescription: MultilingualText;
  keywords: string[];
  
  // Accessibility
  accessibilityFeatures: AccessibilityFeature[];
  interpreterServices: string[];
  accommodations: MultilingualText;
}

type EventCategory = 
  | 'workshop'
  | 'seminar'
  | 'award'
  | 'milestone'
  | 'community'
  | 'fundraiser'
  | 'awareness'
  | 'training';

type AccessibilityFeature = 
  | 'wheelchair-accessible'
  | 'sign-language'
  | 'audio-description'
  | 'large-print'
  | 'closed-captions'
  | 'assistive-listening'
  | 'accessible-parking'
  | 'accessible-restrooms';
```

### 3. Team Member

Information about project team members and leadership.

```typescript
interface TeamMember {
  // Identifiers
  id: string;
  slug: string;
  
  // Personal Information
  name: string;
  preferredName?: string;
  pronouns?: string;
  
  // Professional
  role: MultilingualText;
  department?: string;
  bio: MultilingualContent;
  expertise: string[];
  languages: Language[];
  
  // Media
  photo?: Image;
  alternativePhoto?: Image; // For high contrast mode
  
  // Contact
  email?: string;
  phone?: string;
  website?: string;
  social: SocialLinks;
  
  // Organization
  isLeader: boolean;
  isPublic: boolean; // Whether to show on public team page
  joinDate: Date;
  order: number; // Display order
  
  // Accessibility
  accessibilityNote?: MultilingualText; // If member prefers specific communication methods
  
  // Status
  status: 'active' | 'alumni' | 'advisor';
  updatedAt: Date;
  createdAt: Date;
}

interface SocialLinks {
  linkedin?: string;
  twitter?: string;
  facebook?: string;
  instagram?: string;
  github?: string;
  orcid?: string; // For academic members
  personalWebsite?: string;
}
```

### 4. Page Content

Static and semi-static page content that can be updated through CMS.

```typescript
interface PageContent {
  // Identifiers
  id: string;
  slug: string;
  
  // Content
  title: MultilingualText;
  content: MultilingualContent;
  excerpt?: MultilingualText;
  
  // Media
  featuredImage?: Image;
  images: Image[];
  
  // Navigation
  parentPage?: string;
  menuOrder?: number;
  showInNavigation: boolean;
  
  // SEO
  metaDescription: MultilingualText;
  metaTitle?: MultilingualText;
  keywords: string[];
  canonicalUrl?: string;
  
  // Accessibility
  accessibilityNotes?: MultilingualText;
  altNavigation?: MultilingualText; // Alternative navigation description
  
  // Publishing
  status: 'draft' | 'published' | 'private';
  publishedAt?: Date;
  updatedAt: Date;
  createdAt: Date;
  
  // Features
  template: 'default' | 'landing' | 'about' | 'contact';
  features: PageFeature[];
}

type PageFeature = 
  | 'contact-form'
  | 'newsletter-signup'
  | 'social-sharing'
  | 'breadcrumbs'
  | 'table-of-contents'
  | 'print-version';
```

### 5. Media Assets

Comprehensive media management with accessibility features.

```typescript
interface Image {
  id: string;
  url: string;
  filename: string;
  
  // Metadata
  alt: MultilingualText;
  caption?: MultilingText;
  longDescription?: MultilingualContent; // For complex images
  
  // Technical
  width: number;
  height: number;
  fileSize: number;
  mimeType: string;
  
  // Responsive
  sizes: {
    thumbnail: string;
    small: string;
    medium: string;
    large: string;
    original: string;
  };
  
  // Accessibility
  isDecorative: boolean;
  hasText: boolean; // Whether image contains text
  textContent?: string; // OCR or manual text extraction
  colorDescription?: MultilingualText; // For color-dependent images
  
  // Attribution
  photographer?: string;
  license: string;
  source?: string;
  
  // Dates
  createdAt: Date;
  updatedAt: Date;
}

interface Video {
  id: string;
  url: string;
  filename: string;
  
  // Metadata
  title: MultilingualText;
  description: MultilingualContent;
  
  // Technical
  duration: number; // in seconds
  width: number;
  height: number;
  fileSize: number;
  mimeType: string;
  
  // Accessibility
  captions: Caption[];
  audioDescription?: string; // URL to audio description track
  transcript: MultilingualContent;
  signLanguage?: string; // URL to sign language interpretation
  
  // Thumbnail
  thumbnail: Image;
  
  // Attribution
  creator?: string;
  license: string;
  source?: string;
  
  // Dates
  createdAt: Date;
  updatedAt: Date;
}

interface Caption {
  language: Language;
  url: string; // VTT file URL
  label: string; // "English", "ไทย"
  isDefault: boolean;
}

interface Audio {
  id: string;
  url: string;
  filename: string;
  
  // Metadata
  title: MultilingualText;
  description?: MultilingualContent;
  
  // Technical
  duration: number;
  fileSize: number;
  mimeType: string;
  
  // Accessibility
  transcript: MultilingualContent;
  
  // Attribution
  creator?: string;
  license: string;
  
  // Dates
  createdAt: Date;
  updatedAt: Date;
}

interface Resource {
  id: string;
  title: MultilingualText;
  description?: MultilingualText;
  type: 'pdf' | 'doc' | 'image' | 'video' | 'audio' | 'link' | 'other';
  url: string;
  downloadable: boolean;
  fileSize?: number;
  language: Language[];
  
  // Accessibility
  accessibleVersion?: string; // URL to accessible version
  alternativeFormats: AlternativeFormat[];
  
  createdAt: Date;
  updatedAt: Date;
}

interface AlternativeFormat {
  type: 'large-print' | 'braille' | 'audio' | 'easy-read' | 'sign-language';
  url: string;
  description: MultilingualText;
}
```

### 6. Site Configuration

Global site settings and metadata.

```typescript
interface SiteConfig {
  // Basic Info
  siteName: MultilingualText;
  tagline: MultilingualText;
  description: MultilingualText;
  
  // Branding
  logo: Image;
  favicon: string;
  primaryColor: string;
  secondaryColor: string;
  
  // Localization
  defaultLanguage: Language;
  supportedLanguages: Language[];
  
  // Contact
  contactEmail: string;
  phone?: string;
  address?: {
    street: string;
    city: string;
    province: string;
    postalCode: string;
    country: string;
  };
  
  // Social Media
  social: SocialLinks;
  
  // SEO
  socialImage: Image;
  twitterHandle?: string;
  facebookAppId?: string;
  
  // Features
  features: {
    newsletter: boolean;
    donations: boolean;
    events: boolean;
    blog: boolean;
    gameDemo: boolean;
  };
  
  // Analytics
  analytics: {
    googleAnalyticsId?: string;
    plausibleDomain?: string;
    fathomSiteId?: string;
  };
  
  // Accessibility
  accessibilityStatement: MultilingualContent;
  accessibilityContact: string;
  
  updatedAt: Date;
}
```

### 7. Navigation

Dynamic navigation structure.

```typescript
interface NavigationItem {
  id: string;
  label: MultilingualText;
  url: string;
  order: number;
  parent?: string;
  children?: NavigationItem[];
  
  // Accessibility
  ariaLabel?: MultilingualText;
  description?: MultilingualText;
  
  // Visibility
  showInMainNav: boolean;
  showInFooter: boolean;
  showInMobile: boolean;
  
  // Features
  isExternal: boolean;
  requiresAuth: boolean;
  highlightAsNew: boolean;
  
  updatedAt: Date;
}
```

## Content Relationships

```typescript
// Many-to-many relationships
interface StoryTag {
  storyId: string;
  tagId: string;
}

interface EventAttendee {
  eventId: string;
  userId: string;
  registrationDate: Date;
  status: 'registered' | 'attended' | 'cancelled';
}

// One-to-many relationships
interface Comment {
  id: string;
  contentType: 'story' | 'event' | 'page';
  contentId: string;
  author: {
    name: string;
    email: string;
    website?: string;
  };
  content: string;
  status: 'pending' | 'approved' | 'spam' | 'rejected';
  createdAt: Date;
  parentComment?: string;
}
```

## API Endpoints Structure

```typescript
// RESTful API design
interface API {
  // Stories
  'GET /api/stories': Story[];
  'GET /api/stories/:slug': Story;
  'POST /api/stories': Story;
  'PUT /api/stories/:id': Story;
  'DELETE /api/stories/:id': void;
  
  // Events
  'GET /api/events': Event[];
  'GET /api/events/:slug': Event;
  'POST /api/events': Event;
  'PUT /api/events/:id': Event;
  'DELETE /api/events/:id': void;
  
  // Team
  'GET /api/team': TeamMember[];
  'GET /api/team/:slug': TeamMember;
  
  // Pages
  'GET /api/pages/:slug': PageContent;
  
  // Media
  'POST /api/media/upload': Image | Video | Audio;
  'GET /api/media/:id': Image | Video | Audio;
  
  // Search
  'GET /api/search': SearchResult[];
  
  // Site Config
  'GET /api/config': SiteConfig;
}

interface SearchResult {
  type: 'story' | 'event' | 'page' | 'team';
  id: string;
  title: string;
  excerpt: string;
  url: string;
  relevance: number;
}
```

## Content Management Workflow

### Content Creation Process
1. **Draft Creation**: Content creator adds new content
2. **Review Stage**: Editor reviews for accuracy and accessibility
3. **Translation**: Content translated to all supported languages
4. **Accessibility Check**: Manual accessibility review
5. **Publishing**: Content goes live with proper metadata

### Content Updates
1. **Change Request**: Updates requested through CMS
2. **Version Control**: Previous versions maintained
3. **Approval Process**: Changes reviewed before publishing
4. **Cache Invalidation**: CDN and static caches updated

### Quality Assurance
- Automated accessibility testing
- Content validation (required fields, formats)
- Link checking
- Image optimization
- SEO optimization

## Database Schema (Example with PostgreSQL)

```sql
-- Stories table
CREATE TABLE stories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug_en VARCHAR(255) UNIQUE NOT NULL,
    slug_th VARCHAR(255) UNIQUE,
    title_en TEXT NOT NULL,
    title_th TEXT,
    excerpt_en TEXT,
    excerpt_th TEXT,
    content_en TEXT,
    content_th TEXT,
    featured_image_id UUID REFERENCES images(id),
    author_name VARCHAR(255) NOT NULL,
    author_bio_en TEXT,
    author_bio_th TEXT,
    author_anonymized BOOLEAN DEFAULT false,
    tags TEXT[] DEFAULT '{}',
    category VARCHAR(50),
    themes TEXT[] DEFAULT '{}',
    accessibility_notes_en TEXT,
    accessibility_notes_th TEXT,
    reading_level VARCHAR(20) DEFAULT 'intermediate',
    estimated_read_time INTEGER,
    status VARCHAR(20) DEFAULT 'draft',
    featured BOOLEAN DEFAULT false,
    featured_order INTEGER,
    published_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Events table
CREATE TABLE events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug_en VARCHAR(255) UNIQUE NOT NULL,
    slug_th VARCHAR(255) UNIQUE,
    title_en TEXT NOT NULL,
    title_th TEXT,
    description_en TEXT,
    description_th TEXT,
    start_date TIMESTAMP WITH TIME ZONE NOT NULL,
    end_date TIMESTAMP WITH TIME ZONE,
    timezone VARCHAR(50) DEFAULT 'Asia/Bangkok',
    is_all_day BOOLEAN DEFAULT false,
    location_type VARCHAR(20) DEFAULT 'physical',
    venue_en TEXT,
    venue_th TEXT,
    address JSONB,
    virtual_link TEXT,
    accessibility_info_en TEXT,
    accessibility_info_th TEXT,
    category VARCHAR(50),
    status VARCHAR(20) DEFAULT 'draft',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Team members table
CREATE TABLE team_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    preferred_name VARCHAR(255),
    pronouns VARCHAR(50),
    role_en TEXT NOT NULL,
    role_th TEXT,
    bio_en TEXT,
    bio_th TEXT,
    photo_id UUID REFERENCES images(id),
    email VARCHAR(255),
    social JSONB DEFAULT '{}',
    is_leader BOOLEAN DEFAULT false,
    is_public BOOLEAN DEFAULT true,
    join_date DATE,
    display_order INTEGER,
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Images table
CREATE TABLE images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    url TEXT NOT NULL,
    filename VARCHAR(255) NOT NULL,
    alt_en TEXT NOT NULL,
    alt_th TEXT,
    caption_en TEXT,
    caption_th TEXT,
    width INTEGER,
    height INTEGER,
    file_size INTEGER,
    mime_type VARCHAR(100),
    sizes JSONB DEFAULT '{}',
    is_decorative BOOLEAN DEFAULT false,
    has_text BOOLEAN DEFAULT false,
    photographer VARCHAR(255),
    license VARCHAR(100) DEFAULT 'all-rights-reserved',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

This content model provides a comprehensive foundation for the InOurShoes website, ensuring accessibility, internationalization, and maintainability are built into the data structure from the ground up.
