export type AvailabilityStatus =
  | "OPEN_TO_WORK"
  | "FREELANCE"
  | "EMPLOYED_OPEN"
  | "UNAVAILABLE";

export type ExperienceType = "WORK" | "EDUCATION" | "CERTIFICATION";

export type ProjectStatus = "IN_PRODUCTION" | "IN_DEVELOPMENT" | "ARCHIVED";

export interface PublicSiteConfig {
  projectsEnabled: boolean;
  aboutEnabled: boolean;
  experiencesEnabled: boolean;
  contactEnabled: boolean;
}

export const DEFAULT_SITE_CONFIG: PublicSiteConfig = {
  projectsEnabled: true,
  aboutEnabled: true,
  experiencesEnabled: true,
  contactEnabled: true,
};

export interface ProfileStackItem {
  category: string;
  name: string;
  displayOrder: number;
}

export interface PublicProfile {
  id: string;
  fullName: string;
  headline: string;
  pitch: string;
  bio: string;
  location: string;
  availabilityStatus: AvailabilityStatus;
  contactEmail: string;
  githubUrl: string | null;
  linkedinUrl: string | null;
  whatsappUrl: string | null;
  avatarUrl: string | null;
  resumePdfUrl: string | null;
  stacks: ProfileStackItem[];
  updatedAt: string;
}

export interface PublicExperience {
  id: string;
  title: string;
  organization: string;
  type: ExperienceType;
  location: string;
  startDate: string;
  endDate: string | null;
  current: boolean;
  description: string;
  highlights: string[];
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectSummary {
  id: string;
  title: string;
  slug: string;
  summary: string;
  status: ProjectStatus;
  featured: boolean;
  published: boolean;
  coverImageUrl: string | null;
  liveUrl: string | null;
  repositoryUrl: string | null;
  repositoryPrivate: boolean;
  repositoryNote: string | null;
  displayOrder: number;
  tags: string[];
  updatedAt: string;
}

export interface ProjectGalleryItem {
  imageUrl: string;
  caption: string | null;
  displayOrder: number;
}

export interface ProjectDetail extends ProjectSummary {
  problemStatement: string;
  architectureDecisions: string;
  tradeOffs: string;
  gallery: ProjectGalleryItem[];
  createdAt: string;
}

export interface SubmitContactPayload {
  senderName: string;
  senderEmail: string;
  subject: string;
  message: string;
  website?: string;
}

export interface ContactSubmittedResponse {
  id: string | null;
  status: string;
  createdAt: string;
}
