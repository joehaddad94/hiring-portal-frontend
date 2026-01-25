import { Bootcamp } from './index';

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface StudentFilters {
  bootcamp?: Bootcamp;
  languages?: string[];
  projectTypes?: string[];
  favorite?: boolean;
  databaseTechnologies?: string[];
  cloudPlatforms?: string[];
  dataVisualizationTools?: string[];
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: number;
    email: string;
  };
}
