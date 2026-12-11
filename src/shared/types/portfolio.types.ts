export type AvailabilityStatus =
  | "OPEN_TO_WORK"
  | "FREELANCE"
  | "EMPLOYED_OPEN"
  | "UNAVAILABLE";

export type ExperienceType = "WORK" | "EDUCATION" | "CERTIFICATION";

export type ProjectStatus = "IN_PRODUCTION" | "IN_DEVELOPMENT" | "ARCHIVED";

export type SocialNetwork =
  | "GITHUB"
  | "LINKEDIN"
  | "WHATSAPP"
  | "INSTAGRAM"
  | "TWITTER"
  | "YOUTUBE"
  | "WEBSITE";

export interface ProfileSocialLink {
  network: SocialNetwork;
  label?: string;
  handle: string;
  url?: string;
  displayOrder: number;
}

export interface PublicSiteConfig {
  projectsEnabled: boolean;
  aboutEnabled: boolean;
  experiencesEnabled: boolean;
  contactEnabled: boolean;
  adminLinkEnabled: boolean;
}

export const DEFAULT_SITE_CONFIG: PublicSiteConfig = {
  projectsEnabled: true,
  aboutEnabled: true,
  experiencesEnabled: true,
  contactEnabled: true,
  adminLinkEnabled: true,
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
  instagramUrl: string | null;
  twitterUrl: string | null;
  avatarUrl: string | null;
  resumePdfUrl: string | null;
  stacks: ProfileStackItem[];
  socialLinks?: ProfileSocialLink[];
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
  highlights: string | null;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface UpsertExperiencePayload {
  title: string;
  organization: string;
  type: ExperienceType;
  location: string | null;
  startDate: string;
  endDate: string | null;
  current: boolean;
  description: string;
  highlights: string | null;
  displayOrder: number;
}

export interface UpsertProfilePayload {
  fullName: string;
  headline: string;
  pitch: string;
  bio: string;
  location: string | null;
  availabilityStatus: AvailabilityStatus;
  contactEmail: string;
  githubUrl: string | null;
  linkedinUrl: string | null;
  whatsappUrl: string | null;
  instagramUrl: string | null;
  twitterUrl: string | null;
  avatarUrl: string | null;
  resumePdfUrl: string | null;
  stacks: ProfileStackItem[];
  socialLinks: ProfileSocialLink[];
}

export interface UpdateProfileBasicPayload {
  fullName: string;
  headline: string;
  pitch: string;
  bio: string;
  location: string | null;
  availabilityStatus: AvailabilityStatus;
}

export interface UpdateProfileChannelsPayload {
  contactEmail: string;
  socialLinks: ProfileSocialLink[];
}

export interface UpdateProfileMediaPayload {
  avatarUrl: string | null;
  resumePdfUrl: string | null;
}

export interface UpdateProfileStacksPayload {
  stacks: ProfileStackItem[];
}

export interface UpsertProjectPayload {
  title: string;
  slug: string | null;
  summary: string;
  problemStatement: string;
  architectureDecisions: string;
  tradeOffs: string;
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
  gallery: ProjectGalleryItem[];
}

export interface AdminAppSettings {
  id: string;
  emailEnabled: boolean;
  emailFrom: string;
  emailTo: string | null;
  storageProvider: "local" | "firebase";
  firebaseBucket: string | null;
  firebaseFolder: string;
  storagePublicBaseUrl: string;
  projectsEnabled: boolean;
  aboutEnabled: boolean;
  experiencesEnabled: boolean;
  contactEnabled: boolean;
  adminLinkEnabled: boolean;
  updatedAt: string;
}

export interface UpdateAdminSettingsPayload {
  emailEnabled: boolean;
  emailFrom: string;
  emailTo: string | null;
  storageProvider: "local" | "firebase";
  firebaseBucket: string | null;
  firebaseFolder: string;
  storagePublicBaseUrl: string;
  projectsEnabled: boolean;
  aboutEnabled: boolean;
  experiencesEnabled: boolean;
  contactEnabled: boolean;
  adminLinkEnabled: boolean;
}

export interface AdminContactMessage {
  id: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  message: string;
  read: boolean;
  emailNotificationStatus: string;
  createdAt: string;
  readAt: string | null;
}

export interface PageResponse<T> {
  items: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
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
