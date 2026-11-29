/**
 * Content model types. Runtime validation is implemented in contract.mjs.
 *
 * These types mirror DATA_SCHEMA.md exactly.
 */

export type Locale = 'en' | 'vi';
export type AssetKind = 'image' | 'gif' | 'video' | 'pdf' | 'file';
export type OwnerType = 'project' | 'post';
export type BlockType =
  | 'heading' | 'markdown' | 'image' | 'gallery' | 'gif' | 'video'
  | 'table' | 'code' | 'document' | 'link' | 'metric' | 'quote';

export interface Asset {
  id: string;
  status: 'published';
  kind: AssetKind;
  public_url: string;
  alt_en: string | null;
  alt_vi: string | null;
  caption_en: string | null;
  caption_vi: string | null;
  width: number | null;
  height: number | null;
}

export interface Profile {
  id: string;
  status: 'published';
  name_en: string;
  name_vi: string;
  headline_en: string | null;
  headline_vi: string | null;
  bio_en: string | null;
  bio_vi: string | null;
  interests_en: string | null;
  interests_vi: string | null;
  role_en: string | null;
  role_vi: string | null;
  affiliation_en: string | null;
  affiliation_vi: string | null;
  portrait_asset_id: string | null;
  brand_logo_asset_id: string | null;
  favicon_asset_id: string | null;
  cv_url: string | null;
  linkedin_url: string | null;
  github_url: string | null;
  email: string | null;
  primary_cta_label_en?: string | null;
  primary_cta_label_vi?: string | null;
  primary_cta_url?: string | null;
  secondary_cta_label_en?: string | null;
  secondary_cta_label_vi?: string | null;
  secondary_cta_url?: string | null;
}

export interface Experience {
  id: string;
  status: 'published';
  organization: string;
  logo_asset_id?: string | null;
  role_en: string;
  role_vi: string;
  start_date: string;
  end_date: string | null;
  ongoing: boolean;
  order: number;
}

export interface Education {
  id: string;
  status: 'published';
  institution_en: string;
  institution_vi: string;
  program_en: string;
  program_vi: string;
  start_date: string;
  end_date: string | null;
  expected: boolean;
  logo_asset_id: string | null;
  order: number;
}

export interface Project {
  id: string;
  slug: string;
  status: 'published';
  title_en: string;
  title_vi: string | null;
  summary_en: string;
  summary_vi: string | null;
  category: 'Professional' | 'Academic' | 'Personal';
  topics_json: string[];
  technologies_json: string[];
  start_date: string;
  end_date: string | null;
  featured: boolean;
  featured_order: number | null;
  thumbnail_asset_id: string | null;
  cover_asset_id?: string | null;
  parent_project_id?: string | null;
  repo_url: string | null;
  seo_description_en: string | null;
  seo_description_vi: string | null;
}

export interface Credential {
  id: string;
  status: 'published';
  title_en: string;
  title_vi: string | null;
  issuer: string;
  issue_date: string;
  expiry_date: string | null;
  score: string | null;
  image_asset_id: string | null;
  issuer_logo_asset_id?: string | null;
  description_en?: string | null;
  description_vi?: string | null;
  skills_json?: string[] | null;
  verification_url: string | null;
  featured: boolean;
  featured_order: number | null;
}

export interface Post {
  id: string;
  slug: string;
  status: 'published';
  title_en: string;
  title_vi: string | null;
  summary_en: string;
  summary_vi: string | null;
  topics_json: string[];
  published_date: string;
  updated_date: string | null;
  seo_description_en: string | null;
  seo_description_vi: string | null;
}

export interface Block {
  id: string;
  owner_type: OwnerType;
  owner_id: string;
  locale: Locale;
  status: 'published';
  order: number;
  type: BlockType;
  heading_level: number | null;
  anchor: string | null;
  text: string | null;
  asset_id: string | null;
  url: string | null;
  payload_json: Record<string, unknown> | null;
}

export interface SiteData {
  schemaVersion: 1;
  generatedAt: string;
  profile: Profile | null;
  experience: Experience[];
  education: Education[];
  projects: Project[];
  credentials: Credential[];
  posts: Post[];
  blocks: Block[];
  assets: Asset[];
}
