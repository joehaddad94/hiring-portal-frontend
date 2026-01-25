import { QueryClient, UseQueryResult } from '@tanstack/react-query';
import configureStudents from './students';
import configureUser from './user';
import configureFavorite from './favorites';
import { Student, User } from '../../types';
import { StudentFilters } from '../../types/api';

interface QueryConfig {
  retry?: number;
  gcTime?: number;
  staleTime?: number;
}

export interface Hooks {
  useStudents: (filter?: StudentFilters) => UseQueryResult<Student[], Error>;
  useCurrentUser: () => UseQueryResult<User, Error>;
  useFavorites: () => UseQueryResult<Student[], Error>;
}

export default (queryClient: QueryClient, queryConfig: QueryConfig): Hooks => {
  return {
    ...configureStudents(queryClient, queryConfig),
    ...configureUser(queryClient, queryConfig),
    ...configureFavorite(queryClient, queryConfig),
  };
};
