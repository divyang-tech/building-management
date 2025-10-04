// import { configureStore as _configureStore, type ReducersMapObject } from '@reduxjs/toolkit';
// import createSagaMiddleware, { type SagaMiddlewareOptions } from 'redux-saga';

// import createReducer from './reducers';
// import type { RootState } from './types';

// /**
//  * Create the store with dynamic reducers
//  */
// export function configureStore(initialState?: RootState, extraReducers?: ReducersMapObject) {
//   const reduxSagaMonitorOptions: SagaMiddlewareOptions = {
//     onError: (error, info) => {
//       console.error(error);
//       console.info(info.sagaStack);
//     },
//   };

//   const sagaMiddleware = createSagaMiddleware(reduxSagaMonitorOptions);
//   const { run: runSaga } = sagaMiddleware;

//   const middlewares = [sagaMiddleware];

//   const store = _configureStore({
//     reducer: createReducer(extraReducers),
//     middleware: (getDefaultMiddleware) => {
//       return getDefaultMiddleware({
//         immutableCheck: { warnAfter: 500 },
//         serializableCheck: { warnAfter: 500 },
//       }).concat(middlewares);
//     },
//     preloadedState: initialState,
//     devTools: import.meta.env.VITE_APP_ENV !== 'production',
//   });

//   return { store, runSaga };
// }
