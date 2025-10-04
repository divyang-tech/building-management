import {
  createSlice,
  type ActionReducerMapBuilder,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { Session } from "./types";
import { loginUser } from "./auth.thunks";

export interface AuthInitialState {
  session: Session | null;
  users: Session[];
  loading: boolean;
  error: string | null;
}

const initialState: AuthInitialState = {
  session: null,
  users: [],
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setSession(state, action: PayloadAction<Session>) {
      state.session = action.payload;
    },
    clearSession(state) {
      state.session = null;
    },
    extraReducers: (builder: ActionReducerMapBuilder<AuthInitialState>) => {
      builder
        .addCase(loginUser.pending, (state) => {
          state.loading = true;
          state.error = null;
        })
        .addCase(loginUser.fulfilled, (state, action) => {
          state.loading = false;
          state.session = action.payload;
        })
        .addCase(loginUser.rejected, (state, action) => {
          state.loading = false;
          state.error = action.payload as string;
        });
    },
  },
});

export const { setSession, clearSession } = authSlice.actions;
export default authSlice.reducer;
