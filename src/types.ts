/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  projectUrl: string;
  githubUrl: string;
  imageUrl: string;
  isPublic: boolean;
  status: 'Publicado' | 'En Progreso';
  badge?: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface Experience {
  id: string;
  period: string;
  role: string;
  company: string;
  description: string;
  technologies: string[];
  current?: boolean;
}

export type ViewType = 'home' | 'projects' | 'contact' | 'admin';
