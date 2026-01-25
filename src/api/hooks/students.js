import { useQuery } from '@tanstack/react-query';
import { useAxios } from "../../context/axios";
import { buildStudentKey } from "../config/keys";
import qs from 'qs';

export default (queryClient, queryConfig) => {
    const { retry, gcTime, staleTime } = queryConfig;
    const defaultOptions = {
        retry,
        gcTime,
        staleTime,
    };

    const useStudents = (filter = {}) => {
        const { Api } = useAxios();

        const query_string = qs.stringify(filter, { encode: false });

        return useQuery({
            queryKey: [buildStudentKey(), filter],
            queryFn: async () =>
                Api.getStudents(query_string).then(({ data }) => data),
            ...defaultOptions,
            staleTime: 0,
        });
    };

    return {
        useStudents,
    };
};