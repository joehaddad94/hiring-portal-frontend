import React, { useMemo, createContext, useContext, ReactNode } from 'react';
import Axios, { AxiosInstance, AxiosResponse } from 'axios';
import Cookies from 'js-cookie';
import { FAVORITES_API_ROUTE, STUDENTS_API_ROUTE, USER_API_ROUTE, STUDENTS_FAVORITE_ROUTE } from "./api-routes";
import { Student, User } from '../../types';

export interface Api {
  getStudents: (query_string: string) => Promise<AxiosResponse<Student[]>>;
  getUser: () => Promise<AxiosResponse<User>>;
  getFavorites: (filter?: string) => Promise<AxiosResponse<{ data: Student[] }>>;
  createFavorite: (id: number) => Promise<AxiosResponse>;
  deleteFavorite: (id: number) => Promise<AxiosResponse>;
}

interface AxiosContextType {
  axios: AxiosInstance;
  Api: Api;
}

interface AxiosProviderProps {
  children: ReactNode;
}

const AxiosContext = createContext<AxiosContextType | undefined>(undefined);

export default function AxiosProvider({ children }: AxiosProviderProps): React.ReactElement {
  const axios = useMemo(() => {
    const axiosInstance = Axios.create({
      baseURL: process.env.REACT_APP_API_HOST,
      headers: {
        "Content-Type": "application/json",
      },
    });

    axiosInstance.interceptors.request.use((config) => {
      const token = Cookies.get("se-token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    return axiosInstance;
  }, []);

  const displayError = (): AxiosResponse => {
    return {
      data: {
        data: [],
        message: 'Error'
      },
      status: 500,
      statusText: 'Error',
      headers: {},
      config: {} as any,
    };
  };

  // students
  const getStudents = (query_string: string): Promise<AxiosResponse<Student[]>> =>
    axios.get(STUDENTS_API_ROUTE + query_string);

  // me
  const getUser = (): Promise<AxiosResponse<User>> => axios.get(USER_API_ROUTE);

  // favorites
  const getFavorites = (filter: string = '?populate=*&pagination[page]=1&pagination[pageSize]=100'): Promise<AxiosResponse<{ data: Student[] }>> =>
    axios.get(FAVORITES_API_ROUTE + filter);

  const createFavorite = (id: number): Promise<AxiosResponse> => {
    try {
      return axios.post(STUDENTS_FAVORITE_ROUTE + `/addFavorite/${id}`);
    } catch (err) {
      return Promise.resolve(displayError());
    }
  };

  const deleteFavorite = (id: number): Promise<AxiosResponse> => {
    try {
      return axios.delete(STUDENTS_FAVORITE_ROUTE + `/deleteFavorite/${id}`);
    } catch (err) {
      return Promise.resolve(displayError());
    }
  };

  return (
    <AxiosContext.Provider value={{
      axios,
      Api: {
        getStudents,
        getUser,
        getFavorites,
        createFavorite,
        deleteFavorite
      }
    }}>{children}</AxiosContext.Provider>
  );
}

export const useAxios = (): AxiosContextType => {
  const context = useContext(AxiosContext);
  if (context === undefined) {
    throw new Error('useAxios must be used within a AxiosContextProvider');
  }

  const { axios, Api } = context;

  return {
    axios,
    Api
  };
};
