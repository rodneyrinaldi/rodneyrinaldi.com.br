import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("home", () => {
  test("loads with name, OAB and every fold, without console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("A lei explicada");
    await expect(page.locator("#topo")).toContainText("OAB/SP 417.198");
    for (const id of [
      "ideia",
      "regras",
      "dicionario",
      "oficios",
      "direito",
      "projetos",
      "case",
      "quem-sou",
      "contato",
    ]) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }
    expect(errors).toEqual([]);
  });

  test("the menu highlights the fold on screen", async ({ page }) => {
    await page.goto("/");
    const current = page.locator('nav[aria-label="Principal"] a[aria-current="true"]');
    await expect(current).toHaveAttribute("data-nav-link", "inicio");
    await page.locator("#projetos").scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollBy(0, 200));
    await expect(current).toHaveAttribute("data-nav-link", "projetos");
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await expect(current).toHaveAttribute("data-nav-link", "contato");
  });

  test("tabs switch the example and the tools answer", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("tab", { name: /Dados pessoais/ }).click();
    const output = page.locator("#painel-dados output");
    await expect(output).toContainText("[cpf]");
    await page.locator("#painel-dados input").fill("meu e-mail é ana@exemplo.com");
    await expect(output).toContainText("meu e-mail é [e-mail]");

    await page.getByRole("tab", { name: /Voto/ }).click();
    const voteYear = new Date().getFullYear() - 30;
    await page.locator('#painel-voto input[type="date"]').fill(`${voteYear}-01-01`);
    await expect(page.locator("#painel-voto output")).toContainText('"obrigatório"');
    await page.locator("#painel-voto select").selectOption("0");
    await expect(page.locator("#painel-voto output")).toContainText('"facultativo"');
  });

  test("the curtain moves with the keyboard", async ({ page }) => {
    await page.goto("/");
    const handle = page.getByRole("slider", { name: /direito ou mais código/ });
    await handle.focus();
    await page.keyboard.press("Home");
    await expect(handle).toHaveAttribute("aria-valuenow", "0");
    await page.keyboard.press("ArrowRight");
    await expect(handle).toHaveAttribute("aria-valuenow", "5");
  });

  test("has no automatically detectable accessibility problems", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  });

  test("loads nothing from other domains", async ({ page, baseURL }) => {
    const outside: string[] = [];
    page.on("request", (r) => {
      if (!r.url().startsWith(baseURL!) && !r.url().startsWith("data:")) outside.push(r.url());
    });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    expect(outside).toEqual([]);
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("every text is visible and every example is shown", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#regras .lead")).toBeVisible();
    await expect(page.getByText("Todos são iguais perante a lei", { exact: false })).toBeVisible();
    await expect(page.getByText("O alistamento eleitoral e o voto são:")).toBeVisible();
    await expect(page.locator("#case h2")).toBeVisible();
  });
});

test("privacy page", async ({ page }) => {
  await page.goto("/privacidade");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Política de privacidade");
  await expect(page.locator("footer")).toContainText("OAB/SP 417.198");
});

test("security headers", async ({ request }) => {
  const res = await request.get("/");
  const h = res.headers();
  expect(h["content-security-policy"]).toContain("default-src 'self'");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["x-frame-options"]).toBe("DENY");
});
