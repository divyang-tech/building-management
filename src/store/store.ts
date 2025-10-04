import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "./reducers";

const store = configureStore({
  reducer: rootReducer,
  devTools: import.meta.env.VITE_APP_ENV !== 'production',
});

export type AppDispatch = typeof store.dispatch;

export default store;
