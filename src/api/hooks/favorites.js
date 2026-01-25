import { useQuery } from '@tanstack/react-query';
import { useAxios } from "../../context/axios";
import { FAVORITE_KEY } from "../config/keys";

export default (queryClient, queryConfig) => {
    const { retry, gcTime, staleTime } = queryConfig;
    const defaultOptions = {
        retry,
        gcTime,
        staleTime,
    };

    const useFavorites = () => {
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