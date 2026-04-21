import { describe, expect, it } from "vitest";
import { applyThemeVariables } from "@/lib/theme";

describe("applyThemeVariables", () => {
  it("applies runtime CSS custom properties", () => {
    applyThemeVariables({
      theme_color: "#123456",
      font_main: "Inter, sans-serif",
    });

    expect(document.documentElement.style.getPropertyValue("--theme-color")).toBe("#123456");
    expect(document.documentElement.style.getPropertyValue("--font-main")).toBe("Inter, sans-serif");
  });
});
