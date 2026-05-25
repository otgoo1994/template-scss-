import { queryOptions } from '@tanstack/react-query';
import { axiosInstance } from '~/shared/api';
import { URL } from './table.constants';

export const TableQuery = {
  all: () => ['table'],
  getUsers: () =>
    queryOptions({
      queryKey: [...TableQuery.all(), `getUsers`],
      queryFn: async () => {
        const response = await axiosInstance.get(`${URL.USERS}`);
        return response.data;
      },
      retry: 1,
      staleTime: 0,
      refetchOnMount: true,
      refetchOnWindowFocus: false,
    }),
};
