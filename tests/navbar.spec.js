import { test, expect } from "@playwright/test";

const menu = (page) =>
  page.getByRole("navigation", { name: "Navegación principal" });

const toggle = (page) =>
  page.getByRole("button", { name: /(abrir|cerrar) menú/i });

const enlace = (page, nombre) => menu(page).getByRole("link", { name: nombre });

const scrollY = (page) => page.evaluate(() => window.scrollY);

// En móvil el menú está plegado: lo abre. En escritorio no hace nada.
async function abrirMenuSiHaceFalta(page) {
  const boton = toggle(page);
  if (
    (await boton.isVisible()) &&
    (await boton.getAttribute("aria-expanded")) === "false"
  ) {
    await boton.click();
  }
}

test.describe("Barra de navegación", () => {
  test("muestra la marca y los enlaces principales", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("a.navbar__brand")).toBeVisible();
    await abrirMenuSiHaceFalta(page);
    for (const nombre of [
      /^inicio$/i,
      /^galería$/i,
      /^artistas$/i,
      /^servicios$/i,
      /^experiencias$/i,
      /^contacto$/i,
    ]) {
      await expect(enlace(page, nombre)).toBeVisible();
    }
  });

  test("cambia de estilo al hacer scroll", async ({ page }) => {
    await page.goto("/");
    const barra = page.locator("header.navbar");
    await expect(barra).not.toHaveClass(/navbar--scrolled/);
    await page.evaluate(() => window.scrollTo(0, 300));
    await expect(barra).toHaveClass(/navbar--scrolled/);
  });

  test("'Galería' baja a la sección y queda marcada como activa", async ({
    page,
  }) => {
    await page.goto("/");
    await abrirMenuSiHaceFalta(page);
    await enlace(page, /^galería$/i).click();
    await expect.poll(() => scrollY(page)).toBeGreaterThan(300);
    await abrirMenuSiHaceFalta(page);
    await expect(enlace(page, /^galería$/i)).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  test("'Inicio' vuelve arriba", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => window.scrollTo(0, 1500));
    await abrirMenuSiHaceFalta(page);
    await enlace(page, /^inicio$/i).click();
    await expect.poll(() => scrollY(page)).toBeLessThan(50);
  });

  test("'Contacto' lleva al formulario", async ({ page }) => {
    await page.goto("/");
    await abrirMenuSiHaceFalta(page);
    await enlace(page, /^contacto$/i).click();
    await expect(page.locator("#contact")).toBeInViewport();
  });

  test("desde un servicio, la marca vuelve al inicio", async ({ page }) => {
    await page.goto("/services/tattoos");
    await page.locator("a.navbar__brand").click();
    await expect(page).toHaveURL(/\/$/);
  });

  test("desde un servicio, 'Galería' vuelve al inicio y baja a la sección", async ({
    page,
  }) => {
    await page.goto("/services/tattoos");
    await abrirMenuSiHaceFalta(page);
    await enlace(page, /^galería$/i).click();
    await expect(page).toHaveURL(/\/$/);
    await expect.poll(() => scrollY(page)).toBeGreaterThan(300);
  });

  test("fuera del inicio ningún enlace queda marcado como activo", async ({
    page,
  }) => {
    await page.goto("/services/tattoos");
    await expect(
      page.locator('#navbar-menu [aria-current="page"]'),
    ).toHaveCount(0);
  });
});

test.describe("Menú móvil", () => {
  test.skip(({ isMobile }) => !isMobile, "Solo aplica en móvil");

  test("el botón abre y cierra el menú", async ({ page }) => {
    await page.goto("/");
    const boton = toggle(page);
    await expect(boton).toHaveAttribute("aria-expanded", "false");
    await expect(boton).toHaveAccessibleName("Abrir menú");

    await boton.click();
    await expect(boton).toHaveAttribute("aria-expanded", "true");
    await expect(boton).toHaveAccessibleName("Cerrar menú");
    await expect(page.locator("body")).toHaveCSS("overflow", "hidden");

    await boton.click();
    await expect(boton).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
  });

  test("Esc cierra el menú", async ({ page }) => {
    await page.goto("/");
    const boton = toggle(page);
    await boton.click();
    await expect(boton).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(boton).toHaveAttribute("aria-expanded", "false");
  });

  test("al pulsar un enlace el menú se cierra", async ({ page }) => {
    await page.goto("/");
    const boton = toggle(page);
    await boton.click();
    await enlace(page, /^galería$/i).click();
    await expect(boton).toHaveAttribute("aria-expanded", "false");
  });
});

test("en escritorio no se muestra el botón hamburguesa", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "Solo aplica en escritorio");
  await page.goto("/");
  await expect(toggle(page)).toBeHidden();
});
