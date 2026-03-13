import { test, expect } from "@playwright/test";

test.fixme("get started link", async ({ page }) => {
  await page.goto("https://playwright.dev/");
});

test("get started link", async ({ page }) => {
  test.fixme(
    ({ isMobile }) => isMobile,
    "Is coming back from backlog is a thing?",
  );
  await page.goto("https://playwright.dev/");
});
