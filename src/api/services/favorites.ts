import apiClient from '../client';
import { Student } from '../../types';

const FAVORITES_API_ROUTE = 'favorites';
const STUDENTS_FAVORITE_ROUTE = 'students';

interface FavoritesResponse {
  data: Student[];
}

/**
 * Fetch user's favorites
 */
export const getFavorites = async (
  filter: string = '?populate=*&pagination[page]=1&pagination[pageSize]=100'
): Promise<Student[]> => {
  const response = await apiClient.get<FavoritesResponse>(FAVORITES_API_ROUTE + filter);
  return response.data.data;
};

/**
 * Add a student to favorites
 */
export const createFavorite = async (id: number): Promise<void> => {
  await apiClient.post(`${STUDENTS_FAVORITE_ROUTE}/addFavorite/${id}`);
};

/**
 * Remove a student from favorites
 */
export const deleteFavorite = async (id: number): Promise<void> => {
  await apiClient.delete(`${STUDENTS_FAVORITE_ROUTE}/deleteFavorite/${id}`);
};
