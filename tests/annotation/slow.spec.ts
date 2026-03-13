import { test, expect } from "@playwright/test";

test("slow individually", async ({ page }) => {
  test.slow();
  await page.goto("https://playwright.dev/");
});

test.slow(
  ({ browserName, isMobile }) => browserName === "chromium" && isMobile,
  "slow Chrome on Mobile",
);
test("slow as a group", async ({ page }) => {
  await page.goto("https://playwright.dev/");
});
