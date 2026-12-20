import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  benefits?: string;
  isAvailable?: boolean;
}

const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  credentials: "include",
});

export const productApi = createApi({
  reducerPath: "productApi",
  baseQuery,
  tagTypes: ["Products"],

  endpoints: (builder) => ({
    getProduct: builder.query<Product[], void>({
      query: () => "/products",
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({
                type: "Products" as const,
                id,
              })),
              { type: "Products" as const, id: "List" },
            ]
          : [{ type: "Products" as const, id: "List" }],
    }),

    getProductById: builder.query<Product, number>({
      query: (id) => `/products/${id}`,
      providesTags: (_result, _error, id) => [{ type: "Products", id }],
    }),

    createProduct: builder.mutation<Product, Omit<Product, "id">>({
      query: (newProduct) => ({
        url: "/products",
        method: "POST",
        body: newProduct,
      }),
      invalidatesTags: [{ type: "Products", id: "List" }],
    }),

    updateProduct: builder.mutation<
      Product,
      Partial<Omit<Product, "id">> & Pick<Product, "id">
    >({
      query: ({ id, ...updateProduct }) => ({
        url: `/products/${id}`,
        method: "PUT",
        body: updateProduct,
      }),
      invalidatesTags: [
        { type: "Products", id: "List" },
        { type: "Products", id: "DETAIL" },
      ],
    }),

    deleteProduct: builder.mutation<Product, number>({
      query: (id) => ({
        url: `/products/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [
        { type: "Products", id: "List" },
        { type: "Products", id: "DETAIL" },
      ],
    }),
  }),
});

export const {
  useGetProductQuery,
  useGetProductByIdQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productApi;
