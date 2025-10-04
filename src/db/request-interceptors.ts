import request from './request';

export default function useRegisterInterceptors() {
  request.interceptors.request.use((config) => {
    return config;
  });

  request.interceptors.response.use(
    (response) => {
      return response;
    },
    (error) => {
      return Promise.reject(error);
    }
  );
}
