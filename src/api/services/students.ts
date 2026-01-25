import apiClient from '../client';
import { Student } from '../../types';

const STUDENTS_API_ROUTE = 'students/filter?';

/**
 * Fetch students with optional filters
 */
export const getStudents = async (queryString: string): Promise<Student[]> => {
  const response = await apiClient.get<Student[]>(STUDENTS_API_ROUTE + queryString);
  return response.data;
};
