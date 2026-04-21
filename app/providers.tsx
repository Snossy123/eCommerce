"use client";

import { SWRConfig } from "swr";
import { Toaster } from "sonner";
import { useEffect } from "react";
import { fetchTheme, applyThemeVariables } from "@/lib/theme";

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    fetchTheme().then(applyThemeVariables).catch(() => undefined);
  }, []);

  return (
    <SWRConfig value={{ revalidateOnFocus: false }}>
      {children}
      <Toaster richColors />
    </SWRConfig>
  );
}
