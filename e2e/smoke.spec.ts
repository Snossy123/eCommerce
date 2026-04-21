import { test, expect } from "@playwright/test";

test("storefront smoke", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Modern Storefront")).toBeVisible();
});
