import { kanbanApplicationApi } from "@/api/kanban-application/kanban-application.api";
import { kanbanAuthApi } from "@/api/kanban-auth.api";
import { useAuthStore } from "@/providers/store/auth.store";

export const refreshSessionInterceptor = async (error: any) => {
  const originalRequest = error.config;
  console.log({ error });
  if (error.response.status === 401 && !originalRequest._retry) {
    originalRequest._retry = true; // Mark the request as retried to avoid infinite loops.
    try {
      const { data } = await kanbanAuthApi.post("/refresh");
      console.log({ data });
      // Make a request to your auth server to ref
      if (!data || !data.accessToken) return Promise.reject(error);
      // Store the new access and refresh tokens.
      useAuthStore.getState().setAccessToken(data.accessToken);
      // Update the authorization header with the new access token.
      kanbanApplicationApi.defaults.headers.common["Authorization"] =
        `Bearer ${data.accessToken}`;
      return kanbanApplicationApi(originalRequest); // Retry the original request with the new access token.
    } catch (refreshError) {
      // Handle refresh token errors by clearing stored tokens and redirecting to the login page.
      console.error("Token refresh failed:", refreshError);
      useAuthStore.getState().clearSession();
      return Promise.reject(refreshError);
    }
  }
  return Promise.reject(error); // For all other errors, return the error as is.
};
