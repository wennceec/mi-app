import { test, expect } from "@playwright/test";

test("muestra los productos después de cargar", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByText("Cargando...")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Pan" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Leche" })).toBeVisible();
});

test("quita un producto al hacer click en Quitar", async ({ page }) => {
  await page.goto("/");

  // 1. Espera a que aparezca el Pan
  await expect(page.getByRole("heading", { name: "Pan" })).toBeVisible();

  // 2. Hace click en el PRIMER botón "Quitar"
  await page.getByRole("button", { name: "Quitar" }).first().click();

  // 3. Comprueba que el Pan ya NO se ve
  await expect(page.getByRole("heading", { name: "Pan" })).not.toBeVisible();
});