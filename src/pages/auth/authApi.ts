import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface RegisteredUser {
  id: number;
  name: string;
  surname: string;
  email: string;
}

interface RegisterData {
  name: string;
  surname: string;
  email: string;
  password: string;
}

interface LoginData {
  email: string;
  password: string;
}

export const authApi = createApi({
  reducerPath: "authApi",

  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
    credentials: "include",
  }),

  tagTypes: ["Auth", "Users", "Admin"],

  endpoints: (builder) => ({
    // İstifadəçi qeydiyyatı
    registerUser: builder.mutation<
      { message: string; user: RegisteredUser },
      RegisterData
    >({
      query: (body) => ({
        url: "/auth/register",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Auth"],
    }),
    // Mövcud istifadəçi hesabına giriş
    loginUser: builder.mutation<
      { message: string; user: RegisteredUser; role: string },
      LoginData
    >({
      query: (body) => ({
        url: "/auth/login",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Auth"],
    }),
    // Hazırda daxil olmuş istifadəçi
    getCurrentUser: builder.query<RegisteredUser, void>({
      query: () => "/auth/me",
      providesTags: ["Auth"],
    }),

    // İstifadəçi hesabından çıxış
    logoutUser: builder.mutation<{ message: string }, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
      invalidatesTags: ["Auth", "Admin"],
    }),

    // Admin girişi
    adminLogin: builder.mutation<any, LoginData>({
      query: (body) => ({
        url: "/admin/login",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Admin"],
    }),
    // Hazırda daxil olmuş admini yoxlamaq
    getCurrentAdmin: builder.query<RegisteredUser, void>({
      query: () => "/admin/me",
      providesTags: ["Admin"],
    }),
    // Admin panelində istifadəçilər
    getAdminUsers: builder.query<RegisteredUser[], void>({
      query: () => "/admin/users",
      providesTags: ["Users"],
    }),
  }),
});

export const {
  useRegisterUserMutation,
  useGetCurrentUserQuery,
  useLogoutUserMutation,
  useAdminLoginMutation,
  useGetCurrentAdminQuery,
  useGetAdminUsersQuery,
  useLoginUserMutation,
} = authApi;
