import { test, expect } from "@playwright/test";

test("el botón del footer lleva al formulario", async ({ page }) => {
  await page.goto("/");
  await page.locator("footer").getByRole("link", { name: /reservar cita/i }).click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.locator("#contact")).toBeInViewport();
});

test("el formulario vacío muestra un error en cada campo", async ({ page }) => {
  await page.goto("/#contact");
  await page.getByRole("button", { name: /reservar cita/i }).click();

  for (const campo of [
    "nombre",
    "correo",
    "telefono",
    "servicio",
    "mensaje",
    "privacidad",
  ]) {
    await expect(page.locator(`#${campo}-error`)).toBeVisible();
  }
});

test("rechaza un teléfono inválido", async ({ page }) => {
  await page.goto("/#contact");
  await page.locator("#telefono").fill("12345");
  await page.locator("#telefono").blur();
  await expect(page.locator("#telefono-error")).toBeVisible();
});

test("envía el formulario con datos válidos", async ({ page }) => {
  await page.goto("/#contact");
  await page.locator("#nombre").fill("María Pérez");
  await page.locator("#correo").fill("maria@email.com");
  await page.locator("#telefono").fill("+57 312 810 3686");
  await page.locator("#servicio").selectOption("cover-up");
  await page.locator("#mensaje").fill("Quiero cubrir un tatuaje antiguo en el antebrazo.");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: /reservar cita/i }).click();
  await expect(page.getByText(/recibimos tu solicitud/i)).toBeVisible();
});