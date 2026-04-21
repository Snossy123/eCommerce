import { apiFetch } from "@/lib/api";

export type ThemeSettings = {
  theme_color?: string;
  theme_hover?: string;
  text_color?: string;
  link_color?: string;
  heading_color?: string;
  font_main?: string;
  font_heading?: string;
  logo?: string;
};

type ThemeResponse = {
  data: ThemeSettings;
};

const THEME_DEFAULTS: Required<Omit<ThemeSettings, "logo">> = {
  theme_color: "#C32929",
  theme_hover: "#992020",
  text_color: "#767676",
  link_color: "#222222",
  heading_color: "#222222",
  font_main: "Jost, sans-serif",
  font_heading: "Jost, sans-serif",
};

export async function fetchTheme(): Promise<ThemeSettings> {
  const result = await apiFetch<ThemeResponse>("/api/theme");
  return {
    ...THEME_DEFAULTS,
    ...result.data,
  };
}

export function applyThemeVariables(theme: ThemeSettings): void {
  if (typeof window === "undefined") return;
  const root = document.documentElement;
  root.style.setProperty("--theme-color", theme.theme_color ?? THEME_DEFAULTS.theme_color);
  root.style.setProperty("--theme-hover", theme.theme_hover ?? THEME_DEFAULTS.theme_hover);
  root.style.setProperty("--text-color", theme.text_color ?? THEME_DEFAULTS.text_color);
  root.style.setProperty("--link-color", theme.link_color ?? THEME_DEFAULTS.link_color);
  root.style.setProperty("--heading-color", theme.heading_color ?? THEME_DEFAULTS.heading_color);
  root.style.setProperty("--font-main", theme.font_main ?? THEME_DEFAULTS.font_main);
  root.style.setProperty("--font-heading", theme.font_heading ?? THEME_DEFAULTS.font_heading);
}
