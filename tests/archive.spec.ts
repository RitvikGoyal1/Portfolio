import { test, expect } from "@playwright/test";

test("the footer links to the archive right after Instagram", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  const app =
    process.env.VITE_SITE_DESIGN === "signature" &&
    process.env.VITE_SITE_URL === "https://app.ritvikgoyal.com";
  const link = page.locator(
    app
      ? '.sig-archive-pair a[href="/projects"]'
      : '.world-footer a[aria-label^="Instagram"] + a',
  );
  if (app) {
    await expect(page.locator(".sig-archive-pair a")).toHaveCount(2);
    await expect(
      page.locator(".sig-archive-pair a").first(),
    ).toHaveAccessibleName(/^Instagram/);
  }
  await expect(link).toHaveAccessibleName("All projects");
  await expect(link).toHaveAttribute("href", "/projects");
  await link.click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(page.getByRole("heading", { level: 2 })).toHaveCount(14);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    app
      ? "https://app.ritvikgoyal.com/projects"
      : "https://ritvikgoyal.com/projects",
  );
  await page.getByRole("button", { name: "Mobile" }).click();
  await expect(page.getByRole("heading", { level: 2 })).toHaveText([
    "WealthSnaps",
    "mapSTEM",
    "Note Sage App",
  ]);
  await page.getByRole("button", { name: "List view" }).click();
  await expect(page.getByRole("list")).toHaveClass("list");
  await page.getByRole("button", { name: "All" }).click();
  await expect(page.getByRole("heading", { level: 2 })).toHaveCount(14);
  await page.getByRole("link", { name: /Dealify/ }).click();
  await expect(page).toHaveURL(/\/projects\/dealify$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Dealify",
  );
});

test("all archive links work without client rendering", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 320, height: 720 },
  });
  await page.goto("/projects");
  await expect(page.locator("li a[href]")).toHaveCount(14);
  await expect(page.getByRole("button")).toHaveCount(0);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
  await page.close();
});
