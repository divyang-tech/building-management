// import { combineReducers, type ReducersMapObject } from '@reduxjs/toolkit';

import { combineReducers } from "redux";
import authReducer from '../db/auth/auth.slice'

// import dbReducer from '../db/reducer';
// import type { RootState } from './types';

// /**
//  * Merges the main reducer with the router state and dynamically injected reducers
//  */
// export default function createReducer(
//   injectedReducers: ReducersMapObject = {}
// ) {
//   const rootReducer = combineReducers<RootState>({
//     db: dbReducer,
//     ...injectedReducers,
//     // static reducers will come here
//   });

//   return rootReducer;
// }

const rootReducer = combineReducers({
  auth: authReducer
})

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
