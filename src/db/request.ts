import axios, { AxiosError } from 'axios';

const baseURL = `${import.meta.env.VITE_API_BASE_URL}/api/v1`;

export type CustomError = { status?: number; message: string; field?: string };
export type APIError = AxiosError[] | AxiosError | undefined;

export const request = axios.create({
  baseURL,
});

export default request;
