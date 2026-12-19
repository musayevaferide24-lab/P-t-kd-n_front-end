import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface HomeContent {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

export interface Category {
  id: number;
  name: string;
  image: string;
  path: string;
  order: number;
}

const baseQuery = fetchBaseQuery({
  baseUrl: "http://localhost:5000",
  credentials: "include",
});

export const homeApi = createApi({
  reducerPath: "homeApi",
  baseQuery,
  tagTypes: ["Home", "Categories"],

  endpoints: (builder) => ({
    getHome: builder.query<HomeContent, void>({
      query: () => "/home",

      providesTags: ["Home"],
    }),

    updateHome: builder.mutation<HomeContent, Partial<HomeContent>>({
      query: (updatedHome) => ({
        url: "/home",
        method: "PUT",
        body: updatedHome,
      }),

      invalidatesTags: ["Home"],
    }),

    getCategories: builder.query<Category[], void>({
      query: () => "/categories",

      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({
                type: "Categories" as const,
                id,
              })),
              { type: "Categories" as const, id: "List" },
            ]
          : [{ type: "Categories" as const, id: "List" }],
    }),

    createCategory: builder.mutation<Category, Omit<Category, "id">>({
      query: (newCategory) => ({
        url: "/categories",
        method: "POST",
        body: newCategory,
      }),

      invalidatesTags: [{ type: "Categories", id: "List" }],
    }),

    updateCategory: builder.mutation<
      Category,
      Partial<Omit<Category, "id">> & Pick<Category, "id">
    >({
      query: ({ id, ...updatedCategory }) => ({
        url: `/categories/${id}`,
        method: "PUT",
        body: updatedCategory,
      }),

      invalidatesTags: (result, error, { id }) => [
        { type: "Categories", id },
        { type: "Categories", id: "List" },
      ],
    }),

    deleteCategory: builder.mutation<void, number>({
      query: (id) => ({
        url: `/categories/${id}`,
        method: "DELETE",
      }),

      invalidatesTags: (result, error, id) => [
        { type: "Categories", id },
        { type: "Categories", id: "List" },
      ],
    }),
  }),
});

export const {
  useGetHomeQuery,
  useUpdateHomeMutation,
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} = homeApi;
