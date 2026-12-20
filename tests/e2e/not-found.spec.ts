import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// Security of the 404 (D-028): same fixed page for every wrong address, with nothing of the address in it.
const probes = [
  "/MARCA?token=MARCA",
  "/%3Cscript%3EMARCA%3C/script%3E",
  "/api/MARCA",
  "/.env",
  "/.git/config",
  "/wp-login.php",
  "/%",
];

test("every wrong address gets a real 404, with the security headers and no echo", async ({ request }) => {
  const bodies = new Set<string>();
  for (const path of probes) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(404);
    const h = res.headers();
    expect(h["content-security-policy"], path).toContain("frame-ancestors 'none'");
    expect(h["x-content-type-options"], path).toBe("nosniff");
    expect(h["x-frame-options"], path).toBe("DENY");
    expect(h["x-powered-by"], path).toBeUndefined();
    const body = await res.text();
    expect(body, path).not.toContain("MARCA");
    // addresses meant to stay unlinked must not leak here either
    expect(body, path).not.toMatch(/curriculo|\/status/);
    bodies.add(body);
  }
  expect(bodies.size).toBe(1);
});

test("the 404 page is hidden from search, sends no referrer and shows the way back", async ({ page }) => {
  const outside: string[] = [];
  page.on("request", (r) => {
    if (new URL(r.url()).hostname !== "localhost") outside.push(r.url());
  });
  await page.goto("/nao-existe?x=MARCA");
  await expect(page).toHaveTitle(/Página não encontrada/);
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /noindex/);
  await expect(page.locator('meta[name="referrer"]')).toHaveAttribute("content", "no-referrer");
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  await expect(page.locator("main")).not.toContainText("MARCA");
  await expect(page.locator("footer")).toContainText("OAB/SP 417.198");
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  expect(outside).toEqual([]);
  await page.getByRole("link", { name: "Voltar para o início" }).click();
  await expect(page.locator("#topo")).toBeVisible();
});
