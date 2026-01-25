import { useQuery, UseQueryResult, QueryClient } from "@tanstack/react-query";
import { CURRENT_USER_KEY } from "../config/keys";
import { User } from "../../types";
import { getCurrentUser } from "../services";

interface QueryConfig {
  retry?: number;
  gcTime?: number;
  staleTime?: number;
}

interface UserHooks {
  useCurrentUser: () => UseQueryResult<User, Error>;
}

export default (queryClient: QueryClient, queryConfig: QueryConfig): UserHooks => {
  const { retry, gcTime, staleTime } = queryConfig;
  const defaultOptions = {
    retry,
    gcTime,
    staleTime,
  };

  const useCurrentUser = (): UseQueryResult<User, Error> => {
    return useQuery({
      queryKey: [CURRENT_USER_KEY],
      queryFn: getCurrentUser,
      ...defaultOptions,
      staleTime: 1000000,
    });
  };

  return {
    useCurrentUser,
  };
};
