import { test, expect } from "@playwright/test";

// Genera las imágenes del README en la carpeta docs/
// Se corre con: npx playwright test capturas --project=chromium

test.use({ viewport: { width: 800, height: 600 } });

test("captura: cargando", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "Las capturas se toman solo en Chrome");

  await page.goto("/");
  await expect(page.getByText("Cargando...")).toBeVisible();
  await page.screenshot({ path: "docs/cargando.png" });
});

test("captura: lista de productos", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "Las capturas se toman solo en Chrome");

  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Pan" })).toBeVisible();
  await page.screenshot({ path: "docs/lista.png" });
});

test("captura: después de quitar un producto", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "Las capturas se toman solo en Chrome");

  await page.goto("/");
  await page.getByRole("button", { name: "Quitar" }).first().click();
  await expect(page.getByRole("heading", { name: "Pan" })).not.toBeVisible();
  await page.screenshot({ path: "docs/quitar.png" });
});
