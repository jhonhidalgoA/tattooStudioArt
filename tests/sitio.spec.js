import { test, expect } from "@playwright/test";

const RUTAS = [
  { path: "/", nombre: "Inicio" },
  { path: "/tattooPage", nombre: "Colección de tatuajes" },
  { path: "/services/tattoos", nombre: "Servicio: Tatuajes" },
  { path: "/services/piercing", nombre: "Servicio: Piercing" },
  { path: "/services/design", nombre: "Servicio: Diseño" },
  { path: "/services/cover-up", nombre: "Servicio: Cover-up" },
];

// ---------- utilidades ----------

function vigilarErrores(page) {
  const errores = [];
  page.on("pageerror", (e) => errores.push(`pageerror: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error") errores.push(`console: ${m.text()}`);
  });
  return errores;
}

// Recorre la página para que se carguen las imágenes con loading="lazy"
async function recorrerPagina(page) {
  await page.evaluate(async () => {
    const paso = window.innerHeight * 0.8;
    for (let y = 0; y < document.body.scrollHeight; y += paso) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 150));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForLoadState("networkidle");
}

// El modal está abierto cuando se ve el botón "Quiero algo así"
const modalAbierto = (page) =>
  page.getByText(/quiero algo así/i).filter({ visible: true });

async function abrirYCerrarModal(page, abrir) {
  await abrir.click();
  await expect(modalAbierto(page)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(modalAbierto(page)).toBeHidden();
}

// ---------- todas las páginas ----------

for (const { path, nombre } of RUTAS) {
  test.describe(nombre, () => {
    test("carga sin errores de consola", async ({ page }) => {
      const errores = vigilarErrores(page);
      const respuesta = await page.goto(path);
      expect(respuesta.ok()).toBeTruthy();
      await expect(page.locator("footer.footer")).toBeAttached();
      await recorrerPagina(page);
      expect(errores, errores.join("\n")).toEqual([]);
    });

    test("todas las imágenes cargan", async ({ page }) => {
      await page.goto(path);
      await recorrerPagina(page);
      await expect
        .poll(
          () =>
            page.$$eval("img", (imgs) =>
              imgs
                .filter((i) => i.getClientRects().length > 0)
                .filter((i) => !(i.complete && i.naturalWidth > 0))
                .map((i) => i.currentSrc || i.src),
            ),
          { message: "Imágenes sin cargar", timeout: 15000 },
        )
        .toEqual([]);
    });

    test("no se desborda horizontalmente", async ({ page }) => {
      await page.goto(path);
      await recorrerPagina(page);
      const desborda = await page.evaluate(
        () =>
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth + 1,
      );
      expect(desborda, "La página tiene scroll horizontal").toBe(false);
    });
  });
}

// ---------- inicio ----------

test.describe("Inicio", () => {
  test("el botón del hero lleva al formulario", async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("link", { name: /reservar cita/i })
      .first()
      .click();
    await expect(page).toHaveURL(/#contact$/);
    await expect(page.locator("#contact")).toBeInViewport();
  });

  test("las fotos de la galería abren el modal y Esc lo cierra", async ({
    page,
  }) => {
    await page.goto("/");
    await abrirYCerrarModal(
      page,
      page.locator(".gallery-card__img-wrapper").first(),
    );
  });

  test("las miniaturas del footer abren el modal", async ({ page }) => {
    await page.goto("/");
    await abrirYCerrarModal(
      page,
      page.locator("footer .footer__thumb").first(),
    );
  });
});

// ---------- colección de tatuajes ----------

test.describe("Colección de tatuajes", () => {
  test("una foto abre el modal", async ({ page }) => {
    await page.goto("/tattooPage");
    await abrirYCerrarModal(page, page.locator(".tattoo-card__media").first());
  });

  test("los filtros cambian las fotos y 'Todos' las restaura", async ({
    page,
  }) => {
    await page.goto("/tattooPage");
    const tarjetas = page.locator(".tattoo-card");
    await expect(tarjetas.first()).toBeVisible();
    const total = await tarjetas.count();

    const filtro = (nombre) =>
      page
        .getByRole("button", { name: nombre })
        .or(page.getByRole("tab", { name: nombre }));

    await filtro(/^realismo$/i).click();
    await expect(tarjetas).not.toHaveCount(total);
    await filtro(/^todos$/i).click();
    await expect(tarjetas).toHaveCount(total);
  });
});

// ---------- artistas ----------

test.describe("Artistas", () => {
  test("cada perfil carga y su botón lleva al formulario", async ({ page }) => {
    await page.goto("/");
    const perfiles = await page.$$eval('a[href^="/artistas/"]', (enlaces) => [
      ...new Set(enlaces.map((a) => a.getAttribute("href"))),
    ]);
    expect(
      perfiles.length,
      "No se encontraron enlaces a perfiles",
    ).toBeGreaterThan(0);

    for (const href of perfiles) {
      await page.goto(href);
      await expect(page.locator("h1.artist__profile-name")).toBeVisible();
      await page.getByRole("link", { name: /agendar con/i }).click();
      await expect(page).toHaveURL(/#contact$/);
      await expect(page.locator("#contact")).toBeInViewport();
    }
  });
});

// ---------- páginas de servicio ----------

for (const { path, nombre } of RUTAS.filter((r) =>
  r.path.startsWith("/services"),
)) {
  test(`${nombre}: la galería abre el modal`, async ({ page }) => {
    await page.goto(path);
    await abrirYCerrarModal(
      page,
      page.locator(".service-detail__work").first(),
    );
  });
}
