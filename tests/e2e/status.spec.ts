import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// The tests run without the Supabase variables (playwright.config.ts), so the count is off here.
test("/status answers with a plain note while the count is off, hidden from search", async ({ page }) => {
  const res = await page.goto("/status");
  expect(res?.status()).toBe(200);
  await expect(page.locator("main h1")).toHaveText("Estatísticas de uso");
  await expect(page.locator("main p.status_note")).toContainText("desligada");
  await expect(page.locator(".status_cards")).toHaveCount(0);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
});

test("/status is not linked nor in the sitemap", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator('a[href*="status"]')).toHaveCount(0);
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain("status");
});

test("the visit count tells the page once and the folds as they are reached", async ({ page }) => {
  const sent: { caminho: string; tipo: string }[] = [];
  // the browser does not expose the body of a beacon to the test, so the call itself is observed
  await page.exposeFunction("seen", (body: string) => sent.push(JSON.parse(body)));
  await page.addInitScript(() => {
    navigator.sendBeacon = (_url, body) => {
      (window as unknown as { seen: (b: string) => void }).seen(String(body));
      return true;
    };
  });
  await page.goto("/");
  await expect.poll(() => sent.filter((s) => s.tipo === "pagina").map((s) => s.caminho)).toEqual(["/"]);
  expect(sent.some((s) => s.caminho === "projetos")).toBe(false);
  await page.locator("#projetos").evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  await expect.poll(() => sent.some((s) => s.caminho === "projetos")).toBe(true);
});

test("the count endpoint always answers 204, even to nonsense", async ({ request }) => {
  expect((await request.post("/api/acesso", { data: "x" })).status()).toBe(204);
});
