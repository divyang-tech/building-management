import { createRequestAction } from '../request-action';
import { type checkSignUpEmailRequestPayload, type checkSignUpEmailResponsePayload } from './api-types';

interface LoginPayload {
  email: string;
  password: string;
}

export const loginRequestAction = createRequestAction<LoginPayload>('auth/login');

export const checkSignUpEmail = createRequestAction<
  checkSignUpEmailRequestPayload,
  checkSignUpEmailResponsePayload
>('auth/signup/check-email');
