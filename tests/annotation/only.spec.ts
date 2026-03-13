import { test, expect } from "@playwright/test";

test.only("get started link", async ({ page }) => {
  await page.goto("https://playwright.dev/");
});

test.only(
  "full of something",
  {
    tag: "@regression",
    annotation: {
      type: "test",
      description: "https://missing.csail.mit.edu/2026/code-quality/#testing",
    },
  },
  async ({ page }) => {
    await page.goto("https://playwright.dev/");
  },
);
