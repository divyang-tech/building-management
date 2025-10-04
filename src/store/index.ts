// import { configureStore } from './configureStore';
// import rootSagas from './sagas';

// const { store: appStore, runSaga } = configureStore();

// // run statically imported sagas
// let tasks = rootSagas.map(runSaga);

// if (import.meta.hot) {
//   import.meta.hot.accept('./sagas', async (mod) => {
//     const nextRootSagas = mod?.default;
//     await Promise.all(
//       tasks.map((task) => {
//         task.cancel();
//         return task.toPromise();
//       })
//     );
//     tasks = nextRootSagas.map(runSaga);
//   });
// }

// export default appStore;
