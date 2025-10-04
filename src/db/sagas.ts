import { fork } from 'redux-saga/effects';

import authSaga from './auth/saga';

export default function* rootDbSaga() {
  yield fork(authSaga);
}
