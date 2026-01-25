import { FAVORITE_KEY, MUTATION_KEYS } from "../config/keys";

export default (queryClient, queryConfig) => {
    queryClient.setMutationDefaults([MUTATION_KEYS.POST_FAVORITE], {
        mutationFn: async ({ Api, id }) =>
            Api.createFavorite(id).then((data) => data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [FAVORITE_KEY] });
        },
        onError: (error, _, context) => {},
        onSettled: () => {},
    });

    queryClient.setMutationDefaults([MUTATION_KEYS.DELETE_FAVORITE], {
        mutationFn: async ({ Api, id }) =>
            Api.deleteFavorite(id).then((data) => data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [FAVORITE_KEY] });
        },
        onError: (error, _, context) => {},
        onSettled: () => {},
    });
};