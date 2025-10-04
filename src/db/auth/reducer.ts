import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { getCookie } from '../session';
import type { AuthInitialState, Session } from './types';

const initialState: AuthInitialState = {
  session: getCookie(),
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setSession(state, action: PayloadAction<Session>) {
      state.session = action.payload;
    },
    clearSession(state) {
      state.session = null;
    },
  },
  extraReducers: (builder) => {},
});

export const { setSession, clearSession } = authSlice.actions;

export default authSlice.reducer;
