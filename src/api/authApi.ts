import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { type ILoginResponse } from '../types';

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com' }),
  endpoints: (builder) => ({
    login: builder.mutation<ILoginResponse, any>({
      query: (credentials) => ({
        url: 'auth/login',
        method: 'POST',
        body: credentials,  
      }),
    }),
  }),
});

export const { useLoginMutation } = authApi;