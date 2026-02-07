export interface Project {
  id?: number;
  title: string;
  description: string;
  thumbnailUrl?: string;
  liveDemoUrl?: string;
  sourceCodeUrl?: string;
  category: string;
  technologies: string[];
  client?: Client;
  createdAt?: string;
}

export interface Client {
  id?: number;
  name: string;
  logoUrl?: string;
  websiteUrl?: string;
  description?: string;
  industry?: string;
}