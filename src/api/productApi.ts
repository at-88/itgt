import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { IProductResponse } from '../types';

export const productApi = createApi({
  reducerPath: 'productApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: 'https://dummyjson.com',
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('token') || sessionStorage.getItem('token');
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getProducts: builder.query<IProductResponse, string>({
      query: (search = '') => 
        search ? `products/search?q=${search}` : 'products?limit=100', 
    }),
  }),
});

export const { useGetProductsQuery } = productApi;
