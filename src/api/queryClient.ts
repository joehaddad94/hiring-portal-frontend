import { QueryClient, QueryClientProvider, useMutation } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { GC_TIME_MILLISECONDS, STALE_TIME_MILLISECONDS } from './config/constants';
import configureHooks, { Hooks } from './hooks';
import configureMutations from './mutations';

interface QueryClientConfig {
  API_HOST?: string;
  refetchOnWindowFocus?: boolean;
  staleTime?: number;
  gcTime?: number;
}

interface ConfiguredQueryClient {
  queryClient: QueryClient;
  QueryClientProvider: typeof QueryClientProvider;
  hooks: Hooks;
  useMutation: typeof useMutation;
  ReactQueryDevtools: typeof ReactQueryDevtools;
}

const configureQueryClient = (config?: QueryClientConfig): ConfiguredQueryClient => {
  const baseConfig = {
    API_HOST: config?.API_HOST || process.env.REACT_APP_API_HOST,
  };

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: config?.refetchOnWindowFocus || false,
      },
    },
  });

  const queryConfig = {
    ...baseConfig,
    staleTime: config?.staleTime || STALE_TIME_MILLISECONDS,
    gcTime: config?.gcTime || GC_TIME_MILLISECONDS,
  };

  const hooks = configureHooks(queryClient, queryConfig);

  configureMutations(queryClient, queryConfig);

  return {
    queryClient,
    QueryClientProvider,
    hooks,
    useMutation,
    ReactQueryDevtools,
  };
};

export default configureQueryClient;
