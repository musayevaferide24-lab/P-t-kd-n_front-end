import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface Benefit {
  id: number;
  title: string;
  description: string;
  image: string;
}

const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  credentials: "include",
});

export const benefitsApi = createApi({
  reducerPath: "benefitsApi",
  baseQuery,
  tagTypes: ["Benefits"],

  endpoints: (builder) => ({
    getBenefits: builder.query<Benefit[], void>({
      query: () => "/benefits",
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({
                type: "Benefits" as const,
                id,
              })),
              { type: "Benefits" as const, id: "List" },
            ]
          : [{ type: "Benefits" as const, id: "List" }],
    }),

    createBenefit: builder.mutation<Benefit, Omit<Benefit, "id">>({
      query: (newBenefit) => ({
        url: "/benefits",
        method: "POST",
        body: newBenefit,
      }),
      invalidatesTags: [{ type: "Benefits", id: "List" }],
    }),

    updateBenefit: builder.mutation<
      Benefit,
      Partial<Omit<Benefit, "id">> & Pick<Benefit, "id">
    >({
      query: ({ id, ...updatedBenefit }) => ({
        url: `/benefits/${id}`,
        method: "PUT",
        body: updatedBenefit,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "Benefits", id },
        { type: "Benefits", id: "List" },
      ],
    }),

    deleteBenefit: builder.mutation<{ success: boolean; id: number }, number>({
      query: (id) => ({
        url: `/benefits/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "Benefits", id },
        { type: "Benefits", id: "List" },
      ],
    }),
  }),
});

export const {
  useGetBenefitsQuery,
  useCreateBenefitMutation,
  useUpdateBenefitMutation,
  useDeleteBenefitMutation,
} = benefitsApi;
