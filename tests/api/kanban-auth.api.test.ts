import axios from "axios";
import { describe, expect, test, vi } from "vitest";

vi.mock("axios");

describe("Kanban Auth Api", () => {
  test("should create API instance using correct values", async () => {
    vi.resetModules();
    await import("@/api/kanban-auth.api");
    expect(axios.create).toHaveBeenCalledWith({
      baseURL: "http://localhost:4000/api/auth",
      withCredentials: true,
    });
  });
});
