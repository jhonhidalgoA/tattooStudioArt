import { test, expect } from "@playwright/test";

const dialogo = (page) => page.getByRole("dialog");
const contador = (page) =>
  dialogo(page).locator(".card-modal__meta span").first();
const siguiente = (page) =>
  dialogo(page).getByRole("button", { name: "Siguiente" });
const anterior = (page) =>
  dialogo(page).getByRole("button", { name: "Anterior" });
const cerrar = (page) =>
  dialogo(page).getByRole("button", { name: "Cerrar modal" });
const zoom = (page) => dialogo(page).locator(".card-modal__zoom");
const escenario = (page) => dialogo(page).locator(".card-modal__stage");

// Abre la primera foto de la colección y devuelve el elemento que la abrió
async function abrirPrimera(page) {
  await page.goto("/tattooPage");
  const primera = page.locator(".tattoo-card__media").first();
  await primera.click();
  await expect(dialogo(page)).toBeVisible();
  return primera;
}

async function totalDeFotos(page) {
  const texto = await contador(page).textContent();
  return Number(texto.split("/")[1]);
}

test.describe("Modal: apertura y navegación", () => {
  test("se abre en la foto 01 y enfoca el botón de cerrar", async ({ page }) => {
    await abrirPrimera(page);
    await expect(contador(page)).toHaveText(/^01 \/ \d+$/);
    await expect(cerrar(page)).toBeFocused();
  });

  test("en la primera foto no aparece 'Anterior'", async ({ page }) => {
    await abrirPrimera(page);
    await expect(anterior(page)).toHaveCount(0);
    await expect(siguiente(page)).toBeVisible();
  });

  test("'Siguiente' y 'Anterior' cambian de foto", async ({ page }) => {
    await abrirPrimera(page);
    await siguiente(page).click();
    await expect(contador(page)).toHaveText(/^02 \//);
    await anterior(page).click();
    await expect(contador(page)).toHaveText(/^01 \//);
  });

  test("las flechas del teclado navegan", async ({ page }) => {
    await abrirPrimera(page);
    await page.keyboard.press("ArrowRight");
    await expect(contador(page)).toHaveText(/^02 \//);
    await page.keyboard.press("ArrowLeft");
    await expect(contador(page)).toHaveText(/^01 \//);
  });

  test("las miniaturas saltan a la foto elegida", async ({ page }) => {
    await abrirPrimera(page);
    const miniatura = dialogo(page).getByRole("button", { name: /^Ver foto 3 de/ });
    await miniatura.click();
    await expect(contador(page)).toHaveText(/^03 \//);
    await expect(miniatura).toHaveAttribute("aria-current", "true");
  });

  test("en la última foto no aparece 'Siguiente'", async ({ page }) => {
    await abrirPrimera(page);
    const total = await totalDeFotos(page);
    await dialogo(page)
      .getByRole("button", { name: `Ver foto ${total} de ${total}` })
      .click();
    await expect(siguiente(page)).toHaveCount(0);
    await expect(anterior(page)).toBeVisible();
  });
});

test.describe("Modal: zoom", () => {
  test("el zoom se activa y Esc lo reduce antes de cerrar", async ({ page }) => {
    await abrirPrimera(page);
    await zoom(page).click();
    await expect(escenario(page)).toHaveClass(/card-modal__stage--zoomed/);
    await expect(zoom(page)).toHaveAccessibleName("Reducir imagen");

    await page.keyboard.press("Escape");
    await expect(escenario(page)).not.toHaveClass(/card-modal__stage--zoomed/);
    await expect(dialogo(page)).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialogo(page)).toBeHidden();
  });

  test("cambiar de foto reinicia el zoom", async ({ page }) => {
    await abrirPrimera(page);
    await zoom(page).click();
    await expect(escenario(page)).toHaveClass(/card-modal__stage--zoomed/);
    await siguiente(page).click();
    await expect(escenario(page)).not.toHaveClass(/card-modal__stage--zoomed/);
  });
});

test.describe("Modal: cierre y accesibilidad", () => {
  test("se cierra con la X", async ({ page }) => {
    await abrirPrimera(page);
    await cerrar(page).click();
    await expect(dialogo(page)).toBeHidden();
  });

  test("se cierra con Esc", async ({ page }) => {
    await abrirPrimera(page);
    await page.keyboard.press("Escape");
    await expect(dialogo(page)).toBeHidden();
  });

  test("se cierra al hacer clic fuera", async ({ page }) => {
    await abrirPrimera(page);
    await page.locator(".card-modal").click({ position: { x: 3, y: 3 } });
    await expect(dialogo(page)).toBeHidden();
  });

  test("un clic dentro del modal no lo cierra", async ({ page }) => {
    await abrirPrimera(page);
    await dialogo(page).locator(".card-modal__tag").click();
    await expect(dialogo(page)).toBeVisible();
  });

  test("al cerrar se restaura el scroll y el foco vuelve a la foto", async ({ page }) => {
    const primera = await abrirPrimera(page);
    await expect(page.locator("body")).toHaveCSS("overflow", "hidden");
    await page.keyboard.press("Escape");
    await expect(dialogo(page)).toBeHidden();
    await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
    await expect(primera).toBeFocused();
  });

  test("el foco no sale del modal con Tab ni Shift+Tab", async ({ page }) => {
    await abrirPrimera(page);
    const dentro = () =>
      page.evaluate(() =>
        document.querySelector('[role="dialog"]').contains(document.activeElement),
      );

    for (let i = 0; i < 30; i++) {
      await page.keyboard.press("Tab");
      expect(await dentro()).toBe(true);
    }
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press("Shift+Tab");
      expect(await dentro()).toBe(true);
    }
  });
});

test.describe("Modal: botones de acción", () => {
  test("'Quiero algo así' lleva al formulario", async ({ page }) => {
    await abrirPrimera(page);
    await dialogo(page).getByRole("link", { name: /quiero algo así/i }).click();
    await expect(page).toHaveURL(/\/#contact$/);
    await expect(page.locator("#contact")).toBeInViewport();
  });

  test("desde el inicio, 'Quiero algo así' cierra el modal y baja al formulario", async ({ page }) => {
    await page.goto("/");
    await page.locator("footer.footer .footer__thumb").first().click();
    await expect(dialogo(page)).toBeVisible();
    await dialogo(page).getByRole("link", { name: /quiero algo así/i }).click();
    await expect(dialogo(page)).toBeHidden();
    await expect(page).toHaveURL(/\/#contact$/);
    await expect(page.locator("#contact")).toBeInViewport();
  });

  test("el enlace del artista lleva a su perfil", async ({ page }) => {
    await abrirPrimera(page);
    const enlace = dialogo(page).locator("a.card-modal__artist--link");
    test.skip(
      (await enlace.count()) === 0,
      "La primera foto no tiene un artista con perfil",
    );
    await enlace.click();
    await expect(page).toHaveURL(/\/artistas\/[^/]+$/);
    await expect(page.locator("h1.artist__profile-name")).toBeVisible();
  });
});