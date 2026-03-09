import { configureStore } from "@reduxjs/toolkit";
import { debounceSearchBaseApi } from "../api/baseApi";

export const debounceSearchAppStore = configureStore({
  reducer: {
    [debounceSearchBaseApi.reducerPath]: debounceSearchBaseApi.reducer,
  },
  middleware(getDefaultMiddleware) {
    return getDefaultMiddleware().concat(debounceSearchBaseApi.middleware);
  },
});
