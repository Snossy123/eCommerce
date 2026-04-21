import { describe, expect, it } from "vitest";
import { clearToken, getToken, setToken } from "@/lib/auth-storage";

describe("auth-storage", () => {
  it("writes and clears token", () => {
    setToken("abc");
    expect(getToken()).toBe("abc");
    clearToken();
    expect(getToken()).toBeNull();
  });
});
