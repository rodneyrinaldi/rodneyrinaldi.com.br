import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  { path: "/curriculo", kicker: "Currículo" },
  { path: "/curriculo-advogado", kicker: "Currículo · Direito" },
  { path: "/curriculo-tecnologia", kicker: "Currículo · Tecnologia" },
];

for (const { path, kicker } of pages) {
  test.describe(`landing page: ${path}`, () => {
    test("stands alone, with name and OAB, and stays hidden from search while a draft", async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("Rodney Rinaldi");
      await expect(page.locator("article")).toContainText(kicker);
      await expect(page.locator("article")).toContainText("OAB/SP 417.198");
      await expect(page.locator("footer").last()).toContainText("OAB/SP 417.198");
      await expect(page.locator('nav[aria-label="Principal"]')).toHaveCount(0);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
      await expect(page.getByRole("button", { name: "Imprimir ou salvar em PDF" })).toBeVisible();
      expect(errors).toEqual([]);
    });

    test("has no automatically detectable accessibility problems", async ({ page }) => {
      await page.goto(path);
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
    });
  });
}

test("the law version leaves out what serves only technology", async ({ page }) => {
  await page.goto("/curriculo-advogado");
  await expect(page.locator("article")).toContainText("Gestão de Projetos e Portfólios");
  await expect(page.locator("article")).not.toContainText("Engenharia");
  await expect(page.locator("article")).not.toContainText("Oracle");
});

test("landing pages are not linked from the home page nor listed in the sitemap", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await expect(page.locator('a[href*="curriculo"]')).toHaveCount(0);
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain("curriculo");
});
