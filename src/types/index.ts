// Student/Graduate types
export interface ProjectType {
  id: number;
  projectType: string;
}

export interface Student {
  id: number;
  name: string;
  title: string;
  projectDescription: string;
  github: string;
  youtubeId: string;
  coverImage: string;
  pdf: string;
  calendly: string;
  projectURL: string;
  favoriteBy: User[];
  avatarImage: string;
  projectTypes: ProjectType[];
  bootcamp: Bootcamp;
  priority: number;
}

export interface User {
  id: number;
  email: string;
  name?: string;
  favorites?: Student[];
}

export type Bootcamp = 'FSE' | 'FSW' | 'FSD' | 'UIX';
