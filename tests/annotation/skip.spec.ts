import { test, expect } from "@playwright/test";

test.skip("skip with no detail", async ({ page }) => {
  await page.goto("https://playwright.dev/");
});

test.skip(
  "skip with details!",
  {
    tag: "smoke",
    annotation: {
      type: "to be skip by me",
      description: "to demostrate skip",
    },
  },
  async ({ page }) => {
    await page.goto("https://playwright.dev/");
  },
);

test("conditional skip", async ({ page, isMobile }) => {
  test.skip(isMobile, "Only for desktop");
  await page.goto("https://playwright.dev/");
});

test.skip(
  ({ browserName }) => browserName !== "firefox",
  "This test suite for firefox-only",
);

test.describe("test suite to skip", async () => {
  test("", async ({ page }) => {
    await page.goto("https://playwright.dev/");
  });
});

test.describe("test.skip", () => {
  test.fail("get started link", async ({ page }) => {
    await page.goto("https://playwright.dev/");
  });
});
