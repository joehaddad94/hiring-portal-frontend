import { QueryClient } from '@tanstack/react-query';
import { FAVORITE_KEY, MUTATION_KEYS } from "../config/keys";
import { createFavorite, deleteFavorite } from "../services";

interface QueryConfig {
  retry?: number;
  gcTime?: number;
  staleTime?: number;
}

interface FavoriteMutationVariables {
  id: number;
}

export default (queryClient: QueryClient, queryConfig: QueryConfig): void => {
  queryClient.setMutationDefaults([MUTATION_KEYS.POST_FAVORITE], {
    mutationFn: async ({ id }: FavoriteMutationVariables) => createFavorite(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [FAVORITE_KEY] });
    },
    onError: (error: Error) => {},
    onSettled: () => {},
  });

  queryClient.setMutationDefaults([MUTATION_KEYS.DELETE_FAVORITE], {
    mutationFn: async ({ id }: FavoriteMutationVariables) => deleteFavorite(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [FAVORITE_KEY] });
    },
    onError: (error: Error) => {},
    onSettled: () => {},
  });
};
