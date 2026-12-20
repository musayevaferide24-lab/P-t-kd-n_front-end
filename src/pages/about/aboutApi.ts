import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

interface AboutItem {
  id: number;
  title: string;
  image: string;
  description: string;
  linkTitle?: string;
  linkUrl?: string;
  linkType?: string;
}

const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  credentials: "include",
});

export const aboutApi = createApi({
  reducerPath: "aboutApi",
  baseQuery,
  tagTypes: ["About"],

  endpoints: (builder) => ({
    getAbout: builder.query<AboutItem[], void>({
      query: () => "/about",
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({
                type: "About" as const,
                id,
              })),
              { type: "About" as const, id: "List" },
            ]
          : [{ type: "About" as const, id: "List" }],
    }),

    createAbout: builder.mutation<AboutItem, Omit<AboutItem, "id">>({
      query: (newAbout) => ({
        url: "/about",
        method: "POST",
        body: newAbout,
      }),
      invalidatesTags: [{ type: "About", id: "List" }],
    }),

    updateAbout: builder.mutation<
      AboutItem,
      Partial<Omit<AboutItem, "id">> & Pick<AboutItem, "id">
    >({
      query: ({ id, ...updatedAbout }) => ({
        url: `/about/${id}`,
        method: "PUT",
        body: updatedAbout,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "About", id },
        { type: "About", id: "List" },
      ],
    }),

    deleteAbout: builder.mutation<void, number>({
      query: (id) => ({
        url: `/about/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "About", id },
        { type: "About", id: "List" },
      ],
    }),
  }),
});

export const {
  useGetAboutQuery,
  useCreateAboutMutation,
  useUpdateAboutMutation,
  useDeleteAboutMutation,
} = aboutApi;
