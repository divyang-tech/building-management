import Cookies from 'js-cookie';

import type { Session } from './auth/types';

export function getCookie() {
  const cookieSession = Cookies.get('session');
  if (cookieSession) {
    return JSON.parse(cookieSession);
  }
  return null;
}

export function setCookie(session: Session) {
  Cookies.set('session', JSON.stringify(session), { expires: 2 });
}

export function clearCookie() {
  Cookies.remove('session');
}

export const removeCookie = (cookieName: string = 'session') => {
  Cookies.remove(cookieName);
};
