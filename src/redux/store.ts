import { configureStore } from "@reduxjs/toolkit";
import  authSlice  from "./slices/authSlices";
import  productSlice  from "./slices/productSlices";

export const store = configureStore({
  reducer: {
    auth: authSlice,
    products: productSlice
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;