import { setBearerTokenInterceptor } from "@/api/kanban-application/interceptors/requests";
import { refreshSessionInterceptor } from "@/api/kanban-application/interceptors/responses";
import axios from "axios";

export const kanbanApplicationApi = axios.create({
  baseURL: "http://localhost:4000/api",
  withCredentials: true,
});

kanbanApplicationApi.interceptors.request.use(
  setBearerTokenInterceptor,
  (error) => {
    return Promise.reject(error);
  },
);

kanbanApplicationApi.interceptors.response.use(
  (response) => response, // Directly return successful responses.
  refreshSessionInterceptor,
);
