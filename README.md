# Feria Andina · Práctica Módulo 1 (`Alkemy-01`)

Repositorio de práctica individual del **Módulo 1 · Developer Productivity con IA** (Alkemy · Jujuy).

## Contenido principal
- [AGENTS.md](./AGENTS.md) y [.github/copilot-instructions.md](./.github/copilot-instructions.md): reglas del proyecto coherentes entre sí para asistentes de IA.
- [docs/comparativa-m1.md](./docs/comparativa-m1.md): comparativa con evidencia real entre **Antigravity** (`feat/m1-antigravity`) y **Cursor** (`feat/m1-cursor`) sobre el mismo prompt de `calcularTotal`.
- `web/src/carrito/calcularTotal.ts` y `web/src/carrito/calcularTotal.test.ts`: versión final revisada en `main` con casos borde cubiertos (9/9 tests).

## Cómo ejecutar localmente
```bash
npm install
npm run typecheck
npm test
```
