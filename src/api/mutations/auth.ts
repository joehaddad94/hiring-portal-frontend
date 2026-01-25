import { QueryClient } from '@tanstack/react-query';
import { CURRENT_USER_KEY, MUTATION_KEYS } from "../config/keys";
import Cookies from "js-cookie";
import { Api } from "../../context/axios";

interface QueryConfig {
  retry?: number;
  gcTime?: number;
  staleTime?: number;
}

interface LoginPayload {
  email: string;
  password: string;
}

interface LoginMutationVariables {
  Api: Api;
  payload: LoginPayload;
}

interface LoginResponse {
  data: {
    user: {
      id: number;
      email: string;
    };
    jwt: string;
  };
}

export default (queryClient: QueryClient, queryConfig: QueryConfig): void => {
  queryClient.setMutationDefaults([MUTATION_KEYS.LOGIN_USER], {
    mutationFn: async ({ Api, payload }: LoginMutationVariables): Promise<LoginResponse> =>
      (Api as any).postLogin(payload).then((data: LoginResponse) => data) as Promise<LoginResponse>,
    onSuccess: (data: LoginResponse) => {
      queryClient.setQueryData([CURRENT_USER_KEY], data.data.user);
      Cookies.set('se-token', data.data.jwt);
    },
    onError: (error: Error) => {},
    onSettled: () => {},
  });
};
