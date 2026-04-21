"use client";

import useSWR from "swr";
import { apiFetch } from "@/lib/api";
import { applyThemeVariables, fetchTheme, ThemeSettings } from "@/lib/theme";

export function useTheme() {
  const swr = useSWR<ThemeSettings>("theme", fetchTheme, {
    onSuccess: applyThemeVariables,
  });

  const updateTheme = async (payload: FormData | Record<string, unknown>) => {
    const body = payload instanceof FormData ? payload : JSON.stringify(payload);
    const response = await apiFetch<{ data: ThemeSettings }>("/api/theme", {
      method: "POST",
      body,
    });
    applyThemeVariables(response.data);
    await swr.mutate(response.data, false);
    return response.data;
  };

  return {
    ...swr,
    updateTheme,
  };
}
