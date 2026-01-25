import { QueryClient } from '@tanstack/react-query';
import { CURRENT_USER_KEY, MUTATION_KEYS } from "../config/keys";
import Cookies from "js-cookie";
import { postLogin, LoginPayload, LoginResponse } from "../services";

interface QueryConfig {
  retry?: number;
  gcTime?: number;
  staleTime?: number;
}

interface LoginMutationVariables {
  payload: LoginPayload;
}

export default (queryClient: QueryClient, queryConfig: QueryConfig): void => {
  queryClient.setMutationDefaults([MUTATION_KEYS.LOGIN_USER], {
    mutationFn: async ({ payload }: LoginMutationVariables): Promise<LoginResponse> =>
      postLogin(payload),
    onSuccess: (data: LoginResponse) => {
      queryClient.setQueryData([CURRENT_USER_KEY], data.user);
      Cookies.set('se-token', data.jwt);
    },
    onError: (error: Error) => {},
    onSettled: () => {},
  });
};
