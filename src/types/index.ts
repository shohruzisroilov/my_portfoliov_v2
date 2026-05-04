export interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: Date | string;
  readTime: string;
  tags: string; // Raw JSON string from DB
  language: string;
  published: boolean;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface Project {
  id: string;
  slug?: string | null;
  title: string;
  description: string;
  stack: string; // Raw JSON string from DB
  category: string;
  thumbnail: string;
  year: string;
  startYear?: string | null;
  endYear?: string | null;
  github: string | null;
  live: string | null;
  featured: boolean;
  order: number;
  createdAt: Date | string;
  updatedAt: Date | string;
}

// Version with parsed JSON for UI
export interface ParsedPost extends Omit<Post, 'tags'> {
  tags: string[];
}

export interface ParsedProject extends Omit<Project, 'stack'> {
  stack: string[];
}

export interface ChartData {
  name: string;
  views: number;
  posts: number;
  projects: number;
}

export interface Stats {
  totalPosts: number;
  totalProjects: number;
  totalViews: number;
  totalSubscribers: number;
}

export interface TopPage {
  path: string;
  label: string;
  views: number;
  uniqueVisitors: number;
  percent: number;
}

export interface LatestMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface LatestSubscriber {
  id: string;
  email: string;
  createdAt: string;
}
