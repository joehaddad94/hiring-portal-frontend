import { useQuery, UseQueryResult, QueryClient } from '@tanstack/react-query';
import { buildStudentKey } from "../config/keys";
import { Student } from "../../types";
import { StudentFilters } from "../../types/api";
import { getStudents } from "../services";
import qs from 'qs';

interface QueryConfig {
  retry?: number;
  gcTime?: number;
  staleTime?: number;
}

interface StudentHooks {
  useStudents: (filter?: StudentFilters) => UseQueryResult<Student[], Error>;
}

export default (queryClient: QueryClient, queryConfig: QueryConfig): StudentHooks => {
  const { retry, gcTime, staleTime } = queryConfig;
  const defaultOptions = {
    retry,
    gcTime,
    staleTime,
  };

  const useStudents = (filter: StudentFilters = {}): UseQueryResult<Student[], Error> => {
    const queryString = qs.stringify(filter, { encode: false });

    return useQuery({
      queryKey: [buildStudentKey(), filter],
      queryFn: () => getStudents(queryString),
      ...defaultOptions,
      staleTime: 0,
    });
  };

  return {
    useStudents,
  };
};
