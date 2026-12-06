import { kanbanApplicationApi } from "@/api/kanban-application/kanban-application.api";
import axios from "axios";
import { afterEach, describe, expect, test, vi } from "vitest";
import MockAdapter from "axios-mock-adapter";
import { setBearerTokenInterceptor } from "@/api/kanban-application/interceptors/requests";
import { refreshSessionInterceptor } from "@/api/kanban-application/interceptors/responses";
import { useAuthStore } from "@/providers/store/auth.store";
import { kanbanAuthApi } from "@/api/kanban-auth.api";

const mockAccessToken = "an-access-token";
vi.mock("@/providers/store/auth.store", () => ({
  useAuthStore: {
    getState: vi.fn(() => ({
      accessToken: mockAccessToken,
      clearSession: vi.fn(),
      setAccessToken: vi.fn(),
    })),
  },
}));

vi.mock("@/api/kanban-auth.api", () => ({
  kanbanAuthApi: {
    post: vi.fn(),
  },
}));

describe("Kanban Application Api", () => {
  const applicationInstance = axios.create();
  let mockedInstance = new MockAdapter(applicationInstance);
  afterEach(() => {
    // mockedInstance.restore();

    mockedInstance.reset();
  });
  test("should create Api instance using correct values", async () => {
    expect(kanbanApplicationApi.defaults.baseURL).toBe(
      "http://localhost:4000/api",
    );
    expect(kanbanApplicationApi.defaults.withCredentials).toBe(true);
  });

  test("should use set bearer token interceptor", async () => {
    let capturedConfig;
    applicationInstance.interceptors.request.use(setBearerTokenInterceptor);

    // Definicion comportamiento de la llamada al endpoint
    mockedInstance.onAny("/api/data").reply((config) => {
      capturedConfig = config;
      return [200, {}];
    });
    await applicationInstance.get("/api/data");
    expect(capturedConfig!.headers.Authorization).toBe(
      `Bearer ${mockAccessToken}`,
    );
  });

  test("should use refresh session response interceptor", async () => {
    let capturedConfig;
    vi.mocked(kanbanAuthApi.post).mockResolvedValueOnce({
      data: { accessToken: mockAccessToken },
    });
    applicationInstance.interceptors.response.use(
      (response) => response, // Directly return successful responses.
      refreshSessionInterceptor,
    );
    mockedInstance.onGet("/api/users").reply((config) => {
      capturedConfig = config;
      return [401, {}];
    });

    await applicationInstance.get("/api/users");
    console.log({ capturedConfig });
  });
});
