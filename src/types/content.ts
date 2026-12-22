export type DraftStatus = "published" | "draft";

export interface MediaAssetRef {
  src: string;
  alt: string;
  width: number;
  height: number;
  aspectRatio: string;
  focalPoint?: string;
  caption?: string;
  credit?: string;
  license: string;
}

export interface ProjectCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
}

export interface ProjectCredit {
  role: string;
  name: string;
  teamSlug?: string;
}

export interface CaseStudySection {
  id: string;
  heading: string;
  body: string[];
  image?: MediaAssetRef;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  description: string;
  categoryIds: string[];
  clientLabel: string;
  year: number;
  productionDate: string;
  runtime: string;
  format: string;
  location: string;
  coverImage: MediaAssetRef;
  posterImage: MediaAssetRef;
  heroVideo?: {
    mp4: string;
    webm?: string;
    captionsVtt?: string;
    label: string;
    isPreviewReel: boolean;
  };
  gallery: MediaAssetRef[];
  credits: ProjectCredit[];
  deliverables: string[];
  caseStudySections: CaseStudySection[];
  featured: boolean;
  relatedProjectIds: string[];
  seoTitle: string;
  seoDescription: string;
  ogImage: string;
  draftStatus: DraftStatus;
  publishedAt: string;
}

export interface ArticleCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  coverImage: MediaAssetRef;
}

export interface ArticleBodyBlock {
  type: "heading" | "paragraph" | "quote" | "list" | "image";
  text?: string;
  items?: string[];
  attribution?: string;
  image?: MediaAssetRef;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  body: ArticleBodyBlock[];
  categoryIds: string[];
  authorId: string;
  publishedAt: string;
  updatedAt: string;
  coverImage: MediaAssetRef;
  coverAlt: string;
  featured: boolean;
  readingTime: number;
  relatedArticleIds: string[];
  seoTitle: string;
  seoDescription: string;
  ogImage: string;
  draftStatus: DraftStatus;
}

export interface TeamMember {
  id: string;
  slug: string;
  name: string;
  role: string;
  department: string;
  shortBio: string;
  bio: string[];
  expertise: string[];
  portrait: MediaAssetRef;
  location: string;
  email: string;
  socials: { label: string; href: string }[];
  selectedProjectIds: string[];
  featured: boolean;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "general" | "production" | "contact" | "careers";
}

export interface Service {
  id: string;
  slug: string;
  name: string;
  summary: string;
  longDescription: string[];
  audience: string[];
  coverImage: MediaAssetRef;
  deliverables: string[];
  process: ServiceProcessStep[];
  relatedProjectIds: string[];
  relatedServiceIds: string[];
  faqs: FAQItem[];
  featured: boolean;
  seoTitle: string;
  seoDescription: string;
}

export interface CareerRole {
  id: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  employmentType: string;
  workArrangement: string;
  experience: string;
  summary: string;
  responsibilities: string[];
  requiredQualifications: string[];
  preferredQualifications: string[];
  tools: string[];
  compensationNote: string;
  isDemoListing: boolean;
  relatedRoleIds: string[];
  publishedAt: string;
}

export interface OfficeLocation {
  id: string;
  city: string;
  country: string;
  officeName: string;
  physicalAddress: string;
  description: string;
  image: MediaAssetRef;
  email: string;
  phone: string;
  openingHours: string;
  mapLink: string;
  isDemoLocation: boolean;
}

export interface PartnerItem {
  id: string;
  name: string;
  sector: string;
  isDemo: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  role: string;
  organization: string;
  projectId: string;
  isDemo: boolean;
}

export interface GalleryFrame {
  id: string;
  image: MediaAssetRef;
  caption: string;
  location: string;
  tag: string;
}
