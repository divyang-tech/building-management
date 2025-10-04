import request from '../request';
import type { checkSignUpEmailRequestPayload, checkSignUpEmailResponsePayload } from './api-types';
import urls from './urls';

export async function checkSignUpEmailApi({
  email,
}: checkSignUpEmailRequestPayload): Promise<checkSignUpEmailResponsePayload> {
  const { data } = await request.post(urls.checkSignUpEmail, { email });

  return data;
}

export interface FakeLoginResponse {
  email: string;
  name: string;
  token: string;
}

export function fakeLoginApi({
  email,
  password,
}: {
  email: string;
  password: string;
}): Promise<FakeLoginResponse> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        email,
        name: 'John Doe',
        token: 'fake-jwt-token-123456',
      });
    }, 1000); // simulate network delay
  });
}
