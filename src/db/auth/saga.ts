import { call, put, takeLatest } from 'redux-saga/effects';

import { checkSignUpEmailApi } from '.';
import { checkSignUpEmail, loginRequestAction } from './actions';

function* loginWorker(action: ReturnType<typeof loginRequestAction.request>) {
  //   const { requestId } = action.meta;
  //   try {
  //     yield call(loginAPI, action.payload);
  //     yield put(login.success(requestId));
  //   } catch (error) {
  //     log.error(error);
  //     yield put(login.failure(requestId, error));
  //   }
}
function* checkSignUpEmailWorker(action: ReturnType<typeof checkSignUpEmail.request>) {
  const { requestId } = action.meta;
  try {
    const response: YieldCallType<typeof checkSignUpEmailApi> = yield call(
      checkSignUpEmailApi,
      action.payload
    );
    yield put(checkSignUpEmail.success(requestId, response));
  } catch (error) {
    yield put(checkSignUpEmail.failure(requestId, error));
  }
}

export default function* authSaga() {
  yield takeLatest(loginRequestAction.request, loginWorker);
  yield takeLatest(checkSignUpEmail.request, checkSignUpEmailWorker);
}
