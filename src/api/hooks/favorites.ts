import { useQuery, UseQueryResult, QueryClient } from '@tanstack/react-query';
import { useAxios } from "../../context/axios";
import { FAVORITE_KEY } from "../config/keys";
import { Student } from "../../types";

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
    const { Api } = useAxios();

    return useQuery({
      queryKey: [FAVORITE_KEY],
      queryFn: async () =>
        Api.getFavorites().then(({ data }) => data.data),
      ...defaultOptions,
      staleTime: 1000000,
    });
  };

  return {
    useFavorites,
  };
};
