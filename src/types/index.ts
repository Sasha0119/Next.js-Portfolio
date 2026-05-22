/**
 * TypeScript definitions for the Futuristic Developer Portfolio
 */

export type Theme = 'cyber' | 'dark' | 'light';

export type Language = 'en' | 'uz' | 'ru';

export interface ProjectType {
  id: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  longDescription?: Record<Language, string>;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  featured: boolean;
  category: 'frontend' | 'backend' | 'fullstack';
}

export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'tools' | 'concepts';
  level: number; // 1 to 5
  icon?: string;
}

export interface VisitorStats {
  views: number;
  likes: number;
  countryStats: Record<string, number>;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: string;
  read: boolean;
}
