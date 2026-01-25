import { useQuery, UseQueryResult, QueryClient } from '@tanstack/react-query';
import { FAVORITE_KEY } from "../config/keys";
import { Student } from "../../types";
import { getFavorites } from "../services";

interface QueryConfig {
  retry?: number;
  gcTime?: number;
  staleTime?: number;
}

interface FavoriteHooks {
  useFavorites: () => UseQueryResult<Student[], Error>;
}

export default (queryClient: QueryClient, queryConfig: QueryConfig): FavoriteHooks => {
  const { retry, gcTime, staleTime } = queryConfig;
  const defaultOptions = {
    retry,
    gcTime,
    staleTime,
  };

  const useFavorites = (): UseQueryResult<Student[], Error> => {
    return useQuery({
      queryKey: [FAVORITE_KEY],
      queryFn: () => getFavorites(),
      ...defaultOptions,
      staleTime: 1000000,
    });
  };

  return {
    useFavorites,
  };
};
