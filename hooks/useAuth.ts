"use client";

import { useMemo } from "react";
import useSWR from "swr";
import { apiFetch } from "@/lib/api";
import { clearToken, getToken, setToken } from "@/lib/auth-storage";

type LoginPayload = {
  email: string;
  password: string;
};

type UserResponse = {
  id: number;
  name: string;
  email: string;
};

export function useAuth() {
  const token = getToken();
  const { data, mutate, isLoading } = useSWR<UserResponse>(
    token ? "/api/user" : null,
    (path: string) => apiFetch<UserResponse>(path),
  );

  const isAuthenticated = useMemo(() => Boolean(token), [token]);

  const login = async ({ email, password }: LoginPayload) => {
    const result = await apiFetch<{ token: string }>("/sanctum/token", {
      method: "POST",
      body: JSON.stringify({ email, password }),
      auth: false,
    });
    setToken(result.token);
    await mutate();
    return result.token;
  };

  const logout = () => {
    clearToken();
    mutate(undefined, false);
  };

  return {
    user: data,
    isAuthenticated,
    isLoading,
    login,
    logout,
  };
}
