import { QueryClient } from '@tanstack/react-query';
import authMutation from './auth';
import favoriteMutation from './favorites';

interface QueryConfig {
  retry?: number;
  gcTime?: number;
  staleTime?: number;
}

const configureMutations = (queryClient: QueryClient, queryConfig: QueryConfig): void => {
  authMutation(queryClient, queryConfig);
  favoriteMutation(queryClient, queryConfig);
};

export default configureMutations;
