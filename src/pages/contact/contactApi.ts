import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface ContactInfo {
  id: number;
  phone: string;
  email: string;
  instagram?: string;
  facebook?: string;
}

export interface ContactMessage {
  id: number;
  name: string;
  surname: string;
  phone: string;
  email?: string;
  product?: string[];
  message: string;
}

const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  credentials: "include",
});

export const contactApi = createApi({
  reducerPath: "contactApi",
  baseQuery,
  tagTypes: ["Contact", "Messages"],

  endpoints: (builder) => ({
    getContactInfo: builder.query<ContactInfo, void>({
      query: () => "/contact",
      providesTags: ["Contact"],
    }),

    updateContactInfo: builder.mutation<ContactInfo, Partial<ContactInfo>>({
      query: (updatedInfo) => ({
        url: "/contact",
        method: "PUT",
        body: updatedInfo,
      }),
      invalidatesTags: ["Contact"],
    }),

    sendContactMessage: builder.mutation<
      ContactMessage,
      Omit<ContactMessage, "id">
    >({
      query: (newMessage) => ({
        url: "/contact/messages",
        method: "POST",
        body: newMessage,
      }),
      invalidatesTags: [{ type: "Messages", id: "List" }],
    }),

    getContactMessages: builder.query<ContactMessage[], void>({
      query: () => "/contact/messages",
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({
                type: "Messages" as const,
                id,
              })),
              { type: "Messages" as const, id: "List" },
            ]
          : [{ type: "Messages" as const, id: "List" }],
    }),

    deleteContactMessage: builder.mutation<void, number>({
      query: (id) => ({
        url: `/contact/messages/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "Messages", id },
        { type: "Messages", id: "List" },
      ],
    }),
  }),
});

export const {
  useGetContactInfoQuery,
  useUpdateContactInfoMutation,
  useSendContactMessageMutation,
  useGetContactMessagesQuery,
  useDeleteContactMessageMutation,
} = contactApi;
