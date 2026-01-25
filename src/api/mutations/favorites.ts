import { QueryClient } from '@tanstack/react-query';
import { FAVORITE_KEY, MUTATION_KEYS } from "../config/keys";
import { Api } from "../../context/axios";

interface QueryConfig {
  retry?: number;
  gcTime?: number;
  staleTime?: number;
}

interface FavoriteMutationVariables {
  Api: Api;
  id: number;
}

export default (queryClient: QueryClient, queryConfig: QueryConfig): void => {
  queryClient.setMutationDefaults([MUTATION_KEYS.POST_FAVORITE], {
    mutationFn: async ({ Api, id }: FavoriteMutationVariables) =>
      Api.createFavorite(id).then((data) => data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [FAVORITE_KEY] });
    },
    onError: (error: Error) => {},
    onSettled: () => {},
  });

  queryClient.setMutationDefaults([MUTATION_KEYS.DELETE_FAVORITE], {
    mutationFn: async ({ Api, id }: FavoriteMutationVariables) =>
      Api.deleteFavorite(id).then((data) => data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [FAVORITE_KEY] });
    },
    onError: (error: Error) => {},
    onSettled: () => {},
  });
};
