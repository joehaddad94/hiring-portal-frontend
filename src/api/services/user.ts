import apiClient from '../client';
import { User } from '../../types';

const USER_API_ROUTE = 'users/me';
const AUTH_LOGIN_ROUTE = 'auth/local';

/**
 * Fetch current authenticated user
 */
export const getCurrentUser = async (): Promise<User> => {
  const response = await apiClient.get<User>(USER_API_ROUTE);
  return response.data;
};

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: {
    id: number;
    email: string;
  };
  jwt: string;
}

/**
 * Login user with email and password
 */
export const postLogin = async (payload: LoginPayload): Promise<LoginResponse> => {
  const response = await apiClient.post<LoginResponse>(AUTH_LOGIN_ROUTE, payload);
  return response.data;
};
