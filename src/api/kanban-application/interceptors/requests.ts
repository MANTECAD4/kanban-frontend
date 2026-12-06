import { useAuthStore } from "@/providers/store/auth.store";
import type { InternalAxiosRequestConfig } from "axios";

export const setBearerTokenInterceptor = (
  config: InternalAxiosRequestConfig<any>,
) => {
  const token = useAuthStore.getState().accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
};
