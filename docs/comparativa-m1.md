# Comparativa M1 · `calcularTotal`

## Herramientas usadas
- **Herramienta A:** Google Antigravity — rama `feat/m1-antigravity` (commit `4b2709b`).
- **Herramienta B:** Cursor — rama `feat/m1-cursor` (commit `56b50d3`).

**Prompt exacto utilizado en ambas ramas (sin cambios):**
> `Creá la función calcularTotal(items) en web/src/carrito/calcularTotal.ts. Cada item tiene { precio: number; cantidad: number; descuento?: number }, donde descuento va de 0 a 1. Devolvé el total redondeado a 2 decimales. Si alguna cantidad es negativa, lanzá un Error con el mensaje "Cantidad inválida". Agregá tests con Vitest para: carrito vacío, un producto con descuento y cantidad negativa.`

---

## Comparación

| Criterio | Herramienta A (Antigravity) | Herramienta B (Cursor) |
|---|---|---|
| **Tiempo hasta una versión aceptable** | ~2 min (código + tests + `npm test` y `typecheck` en verde a la primera; +3 min en revisión crítica de casos borde). | ~3 min (código + tests + commit en verde a la primera; +3 min revisando cambios extra en `.gitkeep` y el redondeo). |
| **Correcciones necesarias** | **0** para cumplir el prompt literal. **1 ajuste posterior** en revisión humana (AI Pair Programming) para validar `descuento` fuera de `[0, 1]` y `precio < 0`. | **1 limpieza** (`git checkout --` en `api/src/.gitkeep` y `web/src/carrito/.gitkeep`, tocados sin necesidad) + **2 ajustes** si se elige esta base: redondeo con `Number.EPSILON` y validación de `descuento`/`precio`. |
| **Tests (¿pasan? ¿cubren casos borde?)** | Pasan **3/3** en `357 ms` (`vitest run`). Cubren los 3 casos pedidos (`[]`, producto con descuento `100.5 * 2 * 0.85 = 170.85`, cantidad `-1`). No cubrían casos borde no pedidos (`descuento > 1`, `precio < 0`) hasta la revisión humana (**9/9** en `main`). | Pasan **3/3** en `358 ms` (`vitest run`). Cubren los 3 casos pedidos (`[]`, producto con redondeo `9.99 * 3 * 0.9 = 26.97`, cantidad `-1`). Tampoco cubrieron `descuento` fuera de rango, `precio < 0` ni el borde `1.005`. |
| **Fidelidad a `AGENTS.md`** | **Alta:** TypeScript estricto (`tsc --noEmit` sin errores, cero `any`), nombres del dominio en español (`ItemCarrito`, `calcularTotal`), TSDoc completo, sin dependencias nuevas, respetó no hacer `git push` y usó Conventional Commits. | **Media-alta:** TypeScript estricto (`tsc --noEmit` sin errores, cero `any`), nombres en español, TSDoc, sin dependencias nuevas y Conventional Commits (`feat(carrito): ...`). Como desvíos menores, agregó saltos de línea en dos `.gitkeep` fuera de alcance y ejecutó flujo de git sin esperar revisión previa. |

### Evidencia concreta de ambas implementaciones

**Diferencia clave en el redondeo a 2 decimales:**
```ts
// Herramienta A (Antigravity · feat/m1-antigravity · commit 4b2709b)
return Math.round((total + Number.EPSILON) * 100) / 100;

// Herramienta B (Cursor · feat/m1-cursor · commit 56b50d3)
return Math.round(total * 100) / 100;
```
- Con `{ precio: 1.005, cantidad: 1 }`, `Math.round(1.005 * 100) / 100` devuelve `1` en JavaScript (por representación binaria `100.49999999999999`), mientras que la fórmula con `Number.EPSILON` devuelve correctamente `1.01`.

**Resultados reales de verificación en terminal:**
- `feat/m1-antigravity` (`4b2709b`): `tsc --noEmit` → `0 errores`; `vitest run` → `Test Files 1 passed (1) · Tests 3 passed (3) · 357ms`.
- `feat/m1-cursor` (`56b50d3`): `tsc --noEmit` → `0 errores`; `vitest run` → `Test Files 1 passed (1) · Tests 3 passed (3) · 358ms`.
- `main` (tras revisión crítica y nuevos casos borde): `tsc --noEmit` → `0 errores`; `vitest run` → `Test Files 1 passed (1) · Tests 9 passed (9) · 515ms`.

---

## Qué acepté, qué corregí y por qué

- **Qué acepté:**
  - Elegí la implementación de **Antigravity** (`feat/m1-antigravity`) como base para integrar en `main` porque usa `reduce` de forma limpia, tipa `items` como `readonly ItemCarrito[]`, incluye TSDoc con `@param`, `@returns` y `@throws`, y contempla `Number.EPSILON` en el redondeo.
  - De **Cursor** rescaté su caso de prueba con decimales periódicos (`9.99 * 3 * 0.9 = 26.97`) y lo incorporé a la suite final en `main`.
- **Qué corregí (y por qué):**
  1. **Descarté cambios accidentales en `.gitkeep`:** en la rama de Cursor quedaron modificados `api/src/.gitkeep` y `web/src/carrito/.gitkeep` sin aportar valor; se revirtieron para no meter ruido en el diff.
  2. **Agregué validaciones de dominio faltantes en `main`:** ninguna de las dos herramientas validó que `descuento` esté realmente entre `0` y `1`, ni que `precio` no sea negativo, ni valores no finitos (`NaN` / `Infinity`). Se sumaron las validaciones explícitas y 6 tests nuevos en un commit separado (`fix(carrito): ...`).

---

## Un caso borde que el prompt no contemplaba

El prompt indicaba *"donde descuento va de 0 a 1"*, pero solo pedía lanzar error para cantidad negativa. **Ninguna de las dos herramientas validó el rango de `descuento` ni el signo de `precio`:**

- Si alguien pasa `{ precio: 1000, cantidad: 1, descuento: 1.5 }`, ambas implementaciones originales calculaban `1000 * 1 * (1 - 1.5) = -500`, devolviendo un **total negativo** (como si la cooperativa le debiera dinero al comprador).
- Si alguien pasa `{ precio: 1000, cantidad: 1, descuento: -0.2 }`, calculaban `1200`, aplicando un **recargo del 20 %** silenciosamente.
- Si alguien pasa `{ precio: -500, cantidad: 1 }`, también aceptaban precios negativos.
- Además, en el caso de Cursor, `{ precio: 1.005, cantidad: 1 }` redondeaba erróneamente a `1` en vez de `1.01`.

**Resolución aplicada en `main`:** se agregó validación explícita (`Precio inválido` y `Descuento inválido` fuera de `[0, 1]`, más `Number.isFinite`) y tests unitarios en `web/src/carrito/calcularTotal.test.ts` (9/9 pasando).

---

## Para qué tarea usaría cada herramienta

- **Antigravity:** ideal para tareas de varios pasos donde necesito **modo Planning**, seguimiento estricto de reglas del repositorio (`AGENTS.md` y skills), ejecutar verificaciones (`npm test`, `tsc`) y mantener un flujo ordenado de commits sin acciones sorpresa.
- **Cursor:** muy ágil para ediciones rápidas dentro del editor, prototipado rápido de una función acotada y autocompletado inteligente (*Tab*) cuando ya conozco exactamente el archivo que quiero tocar y voy a revisar el diff línea por línea antes de commitear.

### Reflexión breve
- **Regla de `AGENTS.md` que más impactó:** exigir TypeScript estricto sin `any` y nombres en español garantizó que ambas herramientas generaran exactamente la misma interfaz `ItemCarrito` y archivos consistentes con el proyecto.
- **Dónde la IA "decidió" sola:** en cómo redondear (`Number.EPSILON` vs `Math.round` simple) y en asumir que el caller siempre manda `descuento` y `precio` válidos porque el prompt no aclaró qué error lanzar.
- **Si la tarea fuera 10 veces más grande:** no la pediría en un solo prompt; la dividiría en pasos encadenados (modelo de datos → contrato → implementación → lista de casos borde → tests) validando cada paso con pruebas antes de avanzar.
