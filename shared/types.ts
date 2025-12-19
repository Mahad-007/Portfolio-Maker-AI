/**
 * Shared TypeScript types for Portfolio Maker
 * Used across backend, frontend, and portfolio template
 */

// ============================================
// PORTFOLIO DATA STRUCTURE
// ============================================

export interface PortfolioData {
  personalInfo: PersonalInfo;
  about: About;
  experience: Experience[];
  skills: Skills;
  projects: Project[];
  certificates: Certificate[];
}

export interface PersonalInfo {
  firstName: string;
  lastName: string;
  title: string;
  tagline: string;
  subtitle: string;
  email: string;
  github: string;
  linkedin: string;
}

export interface About {
  bio: string[];
  expertise: Expertise[];
  stats: Stats;
}

export interface Expertise {
  name: string;
  icon: string;
}

export interface Stats {
  projects: string;
  models: string;
  technologies: string;
  agents: string;
}

export interface Experience {
  title: string;
  company: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  icon: string;
  color: string;
  category: string;
}

export interface Skills {
  categories: SkillCategory[];
  technologies: Technology[];
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  gradient: string;
}

export interface Technology {
  name: string;
  icon: string;
  categories: string[];
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  category: string;
  icon: string;
  color: string;
  features: string[];
  link?: string;
}

export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  description: string;
  skills: string[];
  icon: string;
  color: string;
  category: string;
}

// ============================================
// API TYPES
// ============================================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
}

export interface ApiError {
  code: string;
  message: string;
}

// ============================================
// GENERATION TYPES
// ============================================

export type GenerationStatus =
  | 'parsing'
  | 'extracting'
  | 'generating'
  | 'building'
  | 'complete'
  | 'error';

export interface JobStatus {
  jobId: string;
  status: GenerationStatus;
  progress: number;
  message: string;
}

export interface GenerationResult {
  jobId: string;
  userId: string;
  message: string;
  previewUrl: string;
  downloadUrl: string;
  portfolioData: PortfolioData;
  summary: PortfolioSummary;
}

export interface PortfolioSummary {
  name: string;
  title: string;
  experienceCount: number;
  projectsCount: number;
  skillsCount: number;
  certificatesCount: number;
}

// ============================================
// FILE UPLOAD TYPES
// ============================================

export type ResumeFileType = 'pdf' | 'docx';

export interface UploadedFile {
  filename: string;
  originalName: string;
  mimetype: string;
  size: number;
  path: string;
}

// ============================================
// VALIDATION TYPES
// ============================================

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

export interface ValidationError {
  field: string;
  message: string;
  code: string;
}

// ============================================
// BUILD TYPES
// ============================================

export interface BuildResult {
  portfolioPath: string;
  distPath: string;
  dataFilePath: string;
  zipPath?: string;
}

export interface BuildOptions {
  userId: string;
  portfolioData: PortfolioData;
  skipInstall?: boolean;
  skipZip?: boolean;
}

// ============================================
// ERROR CODES
// ============================================

export enum ErrorCode {
  NO_FILE = 'NO_FILE',
  INVALID_FILE_TYPE = 'INVALID_FILE_TYPE',
  FILE_TOO_LARGE = 'FILE_TOO_LARGE',
  PARSE_ERROR = 'PARSE_ERROR',
  GEMINI_API_ERROR = 'GEMINI_API_ERROR',
  INVALID_DATA = 'INVALID_DATA',
  BUILD_FAILED = 'BUILD_FAILED',
  ZIP_CREATION_FAILED = 'ZIP_CREATION_FAILED',
  PORTFOLIO_NOT_FOUND = 'PORTFOLIO_NOT_FOUND',
  ZIP_NOT_FOUND = 'ZIP_NOT_FOUND',
  RATE_LIMIT_EXCEEDED = 'RATE_LIMIT_EXCEEDED',
  INTERNAL_ERROR = 'INTERNAL_ERROR',
}

// ============================================
// ICON MAPPING TYPES
// ============================================

export type LucideIconName = string; // e.g., 'Brain', 'Cpu', 'Bot', 'Database'
export type ReactIconName = string; // e.g., 'SiPython', 'SiReact', 'SiTypescript'

export interface IconMapping {
  lucide: Record<string, LucideIconName>;
  reactIcons: Record<string, ReactIconName>;
}

// ============================================
// CONFIGURATION TYPES
// ============================================

export interface AppConfig {
  port: number;
  nodeEnv: 'development' | 'production' | 'test';
  uploadDir: string;
  generatedDir: string;
  templatePath: string;
  maxFileSize: number;
  allowedOrigins: string[];
  geminiApiKey: string;
  cleanupInterval: number;
}

// ============================================
// UTILITY TYPES
// ============================================

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

export type OptionalFields<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
