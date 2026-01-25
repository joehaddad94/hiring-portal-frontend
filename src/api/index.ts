import configureQueryClient from "./queryClient";

const {
  queryClient,
  QueryClientProvider,
  hooks,
  ReactQueryDevtools,
  useMutation,
} = configureQueryClient({
  // notifier,
});

export {
  queryClient,
  useMutation,
  QueryClientProvider,
  hooks,
  ReactQueryDevtools,
};
