import { createAsyncThunk } from "@reduxjs/toolkit";
import request from "../request";
import { UserRole, type Session } from "./types";

interface LoginPayload {
  email: string;
  password: string;
  role: UserRole; // agent / agency / builder
}

export const loginUser = createAsyncThunk<Session, LoginPayload>(
  'auth/loginUser',
  async (payload, { rejectWithValue }) => {
    try {
      // Dummy API call
      const res = await request.get('https://dummyjson.com/users');

      // Find user by email (just for demo)
      const user = res.data.users.find((u: any) => u.email === payload.email);

      if (!user) {
        return rejectWithValue('User not found');
      }

      // Create session
      const session: Session = {
        id: user.id,
        email: user.email,
        name: `${user.firstName} ${user.lastName}`,
        token: 'dummy-token',
        role: payload.role,
      };

      return session;
    } catch (err: any) {
      return rejectWithValue(err.message || 'Login failed');
    }
  }
);