# AGENTS.md

## Proyecto

DevJobs: bolsa de empleo para desarrolladores.
Stack: React 19 + Vite 8, `react-router` 8, CSS global (`src/index.css`) y CSS Modules por componente/vista.

## Antes de tocar UI

Lee `design.md` en la raíz. Es la fuente de verdad de:

- tokens de color, tipografía, espaciado y radios;
- breakpoints y reglas responsive;
- patrones por componente/vista;
- accesibilidad, copy y anti-patrones;
- deuda técnica conocida.

No introduzcas colores, fuentes ni patrones nuevos sin documentarlos en `design.md`.
Si implementas un patrón visual nuevo, actualiza `design.md` en el mismo cambio.

## Reglas clave

- Usa los tokens de `src/index.css` (`:root`). Nada de colores hardcodeados.
- Mantén la paleta actual (navy + azul). El verde `#10b981` solo para el badge "Nuevo".
- Acciones principales: `--primary-hover` con texto blanco; hover `--primary-dark`.
- Todo debe funcionar a 360px de ancho, sin desbordes horizontales.
- `:focus-visible` obligatorio en interactivos; respeta `prefers-reduced-motion`.
- Copy en español, consistente: usar "empleos".
- Evita emojis como iconos, flechas "→", metadatos con "·", labels en mayúsculas y cards idénticas con sombra/hover-lift.
- No uses `nth-child` para estilos de sección; usa clases.
- Prefiere clases/módulos y hairlines antes que sombras.

## Comandos

```bash
npm run dev
npm run build
npm run lint
```

Nota: `npm run lint` tiene 2 errores previos ajenos a la UI:
`src/hooks/useContactForm.jsx` (`Swal` no definido) y `src/hooks/useRouter.jsx` (`Navigate` sin usar).
No los introduzcas de nuevo; si los corriges, actualiza esta nota.

## Verificación antes de terminar

- `npm run build` pasa.
- Sin desbordes a 360px / 600px / 900px / desktop.
- Contraste AA y foco visible.
- `design.md` actualizado si cambió un patrón.
