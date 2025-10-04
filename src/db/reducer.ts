import { combineReducers } from '@reduxjs/toolkit';

import authReducer from './auth/reducer';
import type { AuthInitialState } from './auth/types';

export interface DbState {
  auth: AuthInitialState;
}

const dbReducer = combineReducers({
  auth: authReducer,
});

export default dbReducer;
