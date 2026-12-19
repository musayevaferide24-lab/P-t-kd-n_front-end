import { configureStore } from "@reduxjs/toolkit";
import { productApi } from "../pages/products/productsApi";
import { setupListeners } from "@reduxjs/toolkit/query";
import { aboutApi } from "../pages/about/aboutApi";
import { contactApi } from "../pages/contact/contactApi";
import { benefitsApi } from "../pages/benefits/benefitsApi";
import { homeApi } from "../pages/home/homeApi";
import { authApi } from "../pages/auth/authApi";

export const store = configureStore({
  reducer: {
    [productApi.reducerPath]: productApi.reducer,
    [aboutApi.reducerPath]: aboutApi.reducer,
    [contactApi.reducerPath]: contactApi.reducer,
    [benefitsApi.reducerPath]: benefitsApi.reducer,
    [homeApi.reducerPath]: homeApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      productApi.middleware,
      aboutApi.middleware,
      contactApi.middleware,
      benefitsApi.middleware,
      homeApi.middleware,
      authApi.middleware,
    ),
});

setupListeners(store.dispatch);
