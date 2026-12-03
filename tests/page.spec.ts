import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const locales = ["ru", "en", "kk"] as const;

for (const lang of locales) {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`/${lang} in ${colorScheme} mode has no accessibility violations`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      await page.goto(`/${lang}`);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"])
        .analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);
    });
  }
}

test("/ redirects to the visitor's language", async ({ browser }) => {
  const context = await browser.newContext({ locale: "kk-KZ", extraHTTPHeaders: { "accept-language": "kk-KZ,ru;q=0.8" } });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page).toHaveURL(/\/kk$/);
  await context.close();
});

test("project picker switches the project and keeps it in the URL", async ({ page }) => {
  await page.goto("/en");
  await page.getByRole("radio", { name: "GymLog" }).check({ force: true });
  await expect(page.getByRole("heading", { level: 3, name: "GymLog" })).toBeVisible();
  await expect(page).toHaveURL(/project=gymlog/);
  await page.reload();
  await expect(page.getByRole("heading", { level: 3, name: "GymLog" })).toBeVisible();
});

test("theme toggle switches and remembers the theme", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/en");
  await page.getByRole("button", { name: /light or dark theme/i }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
});

test("mobile menu opens, closes on Escape and returns focus", async ({ page, isMobile }) => {
  test.skip(!isMobile, "The menu button only shows on small screens");
  await page.goto("/en");
  const button = page.getByRole("button", { name: "Open menu" });
  await button.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(button).toBeFocused();
});
