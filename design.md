# Sistema de diseño — DevJobs

Documento de referencia para construir y revisar UI sin repetir el análisis de diseño.
Antes de tocar estilos, componentes o vistas, lee la sección que corresponda y sigue los tokens y reglas de aquí.

- Producto: bolsa de empleo para desarrolladores.
- Audiencia: developers en búsqueda activa.
- Trabajo principal de la UI: escanear vacantes rápido, comparar empresa/ubicación/stack/salario y postularse.
- Paleta oficial: la definida en `src/index.css` (`:root`). No introducir colores nuevos sin justificarlo.
- Estado: `Detail`, `Search`, el listado (`JobCard`) y la paginación ya siguen este sistema. El header cubre móvil.

---

## 1. Dirección de diseño

DevJobs debe sentirse como una herramienta técnica sobria, no como una landing SaaS genérica.

Principios:

1. La información manda: densidad útil antes que decoración.
2. Un solo acento por vista: el azul `--primary-light` se reserva para foco, enlaces, iconos y marcadores; las acciones usan azul oscuro con texto blanco.
3. Jerarquía explícita: título > dato decisivo (salario/empresa) > metadatos > acciones.
4. Estructura con significado: separadores y etiquetas solo cuando comunican contenido, no como adorno.
5. Movimiento con propósito: feedback de interacción o carga; nunca animaciones decorativas repartidas.
6. Paleta oscura continua: no mezclar superficies translúcidas tipo "glass" con sólidas sin razón.
7. Copy breve, en español, orientado a la acción.

Dirección para empleos: lista de cards compactas de ancho completo. Densidad por jerarquía, meta y stack, no por columnas tipo tabla. Evitar el "kit de cards SaaS" con sombras y hover-lift.

---

## 2. Tokens

Definidos en `src/index.css` → `:root`.

### Color

| Token | Valor | Uso |
| --- | --- | --- |
| `--primary` | `#3b4550` | Botones neutros / superficies secundarias |
| `--primary-dark` | `#0a3d66` | Hover de acciones principales |
| `--primary-hover` | `#0d5ba8` | Fondo de acciones principales (contraste AA con blanco) |
| `--primary-light` | `#09f` | Acento: iconos, enlaces, foco, marcadores |
| `--background` | `#06182a` | Fondo global |
| `--card-bg` | `#1e293b` | Superficies de panel/card |
| `--input-bg` | `#1e293b` | Fondo de inputs |
| `--text-primary` | `#ffffff` | Títulos y texto principal |
| `--text-secondary` | `#cbd5e1` | Cuerpo y metadatos importantes |
| `--text-muted` | `#94a3b8` | Texto secundario/atenuado |
| `--border` | `rgba(255,255,255,0.1)` | Bordes y separadores |
| `--shadow` | `rgba(0,0,0,0.3)` | Sombras (usar con moderación) |

Verde de estado: `#10b981` (badge "Nuevo"). Con texto oscuro `#06182a`. No usar blanco sobre este verde.

### Tipografía

- Fuente canónica: `Inter Variable` (cargada en `src/index.css`, líneas 39-46).
- Fallback: `system-ui, sans-serif`.
- El body ya usa `'Inter Variable', system-ui, sans-serif` globalmente.
- Datos numéricos: `font-variant-numeric: tabular-nums`.
- Datos técnicos (stack, salario, conteos): `ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace`.

Escala vigente:

| Rol | Tamaño | Peso | Detalle |
| --- | --- | --- | --- |
| Título de detalle | `clamp(1.75rem, 4vw, 2.5rem)` | 700 | `line-height: 1.15`, tracking `-0.02em` |
| Título de sección | `1.25rem` | 600 | tracking `-0.01em` |
| H2 de features | `1.875rem` | 700 | `main > section.features h2` |
| Título global h1 | `1.5rem` | 700 | Header/logo |
| Cuerpo | `1rem` | 400 | `line-height: 1.6` |
| Cuerpo de detalle | `1rem` | 400 | `line-height: 1.7`, máximo `68ch` |
| Meta | `0.875rem`–`0.95rem` | 400–600 | Empresa, ubicación, breadcrumb |
| Tags | `0.75rem` | 500 | Mono, sin mayúsculas forzadas |

Regla: líneas de texto de hasta 80 caracteres. En detalle, `max-width: 68ch`.

### Espaciado

Escala usada: `0.25 / 0.5 / 0.75 / 1 / 1.25 / 1.5 / 2 / 3rem`.

- Gap entre tarjetas/tags: `0.5rem`.
- Padding de panel: `clamp(1.25rem, 4vw, 2rem)`.
- Separación entre secciones de contenido: `padding-block: 1.5rem` + hairline.
- Ancho de contenido:
  - Detalle/paneles: `56rem`.
  - Sección de features: `1000px`.
  - Contenido global: `--content-max: 800px`.
- Padding lateral de página: `var(--content-padding)` (`clamp(1rem, 4vw, 2.5rem)`).

### Radios

- Controles y chips: `0.375rem`.
- Botones: `0.5rem`.
- Paneles: `0.75rem`.
- Evitar `999px` salvo que el elemento sea realmente un tag/pill; preferir rectángulos suaves.

### Sombras

- Preferir borde + superficie antes que sombra.
- En detalle, los paneles no llevan sombra.
- No usar glow azul decorativo en botones.

---

## 3. Layout y responsive

Breakpoints oficiales:

| Breakpoint | Uso |
| --- | --- |
| `<= 600px` | Móvil: una columna, controles a ancho completo |
| `640px` | Cambios de fila/columna en detalle |
| `900px` | Features pasa de 3 a 2 columnas |

Reglas móviles:

- Todo debe funcionar a 360px de ancho.
- Formularios y filtros: `flex-direction: column`, `width: 100%`.
- Evitar anchos intrínsecos en selects/inputs; usar `width: 100%` y `min-width: 0`.
- El contenido nunca debe quedar pegado al borde: aplicar `padding-inline: var(--content-padding)`.
- Paginación debe envolver (`flex-wrap: wrap`) o condensarse; nunca desbordar.
- Header no debe desbordar con logo + nav + acciones. Si no cabe, reducir gaps o pasar acciones a otra fila.

Patrón de ancho:

```css
padding-inline: var(--content-padding);
max-width: 56rem;
margin-inline: auto;
```

---

## 4. Patrones por componente y vista

### Header (`src/components/Header.jsx`, `src/index.css`)

- Logo (icono + "DevJobs") a la izquierda.
- Navegación a la derecha con `margin-left: auto`.
- `padding-inline: var(--content-padding)` para pegar a los extremos.
- Acciones/avatares al extremo derecho.
- Estados de enlace: `--text-secondary` → `--text-primary`/acento en hover/focus.
- Móvil (`<=600px`): se ocultan las acciones/avatares, se reducen gaps, logo y tamaño de nav. El nav se mantiene a la derecha con `margin-left: auto`.

### Home (`src/pages/Home.jsx`, `src/index.css`)

- Hero como primera sección.
- Features: `<section className="features">`; grid `repeat(3, minmax(0, 1fr))`, `max-width` efectivo de 1000px, `padding-bottom: 3rem`.
- Responsive: 3 columnas → 2 (`900px`) → 1 (`600px`).
- No usar `nth-child` para estilos de sección; usar clases (`section.features`).

### Búsqueda (`src/pages/Search.jsx`, `src/pages/Search.module.css`, `src/components/SearchFormSection.jsx`, `src/components/SearchFormSection.module.css`)

- Estructura: formulario de búsqueda + sección de resultados, ambos con `padding-inline: var(--content-padding)`.
- Formulario: input principal, tres selects y acción "Limpiar filtros". Labels visibles solo para lectores de pantalla; foco visible en todos los controles.
- Texto con debounce de `400ms`. Texto, filtros y página viven en la URL (`text`, `technology`, `location`, `experienceLevel`, `page`).
- Resultados: encabezado "Resultados" con conteo y página, chips para cada filtro activo (incluida la búsqueda) y "Limpiar filtros".
- El fetch usa la API de empleos con `limit=5` y `offset`; no duplicar lógica de paginación en el cliente.
- Estados: skeleton con forma de card, vacío accionable y error con "Reintentar".
- Ancho de contenido: `min(100%, 56rem)`; filtros en columna y ancho completo en móvil.

### Listado de empleos (`src/components/JobsListings.jsx`, `src/components/JobCard.jsx`, `src/components/JobCard.module.css`)

Patrón implementado: una card compacta por empleo, a ancho completo. No convertir a filas tipo tabla salvo decisión de producto.

- Superficie `--card-bg`, borde hairline, radio `0.75rem`, sin sombra ni `translateY` en hover.
- Título + badge "Nuevo" (verde con texto oscuro).
- Meta con iconos SVG (empresa, ubicación), en lista.
- Máximo 3 tecnologías + "+N"; tags rectangulares en mono.
- Salario en blanco, tabular, con más peso que el resto del footer.
- Footer con "Ver empleo", sin flechas decorativas.
- Card enlazada completa; `focus-visible` en el enlace.
- Desktop y móvil comparten una columna; los metadatos y tags envuelven sin desbordar.

```text
Resultados    24 empleos. Página 1 de 5
[Búsqueda: react ×] [Tecnología: React ×]  Limpiar filtros
────────────────────────────────────────────
Frontend Engineer                    Nuevo
Empresa            Ubicación
[React] [TypeScript] [+2]
Salario                      Ver empleo
────────────────────────────────────────────
```

### Detalle de empleo (`src/pages/Detail.jsx`, `src/pages/Detail.module.css`)

Implementado y es la referencia actual del sistema:

- Breadcrumb: "Empleos / {título}".
- Panel sólido (`--card-bg`), borde, sin sombra.
- Header: título + badge "Nuevo"; meta con iconos SVG (empresa, ubicación, salario); tags de tecnología.
- Salario con números tabulares y mayor peso.
- Secciones separadas por hairline; se omiten si no tienen contenido.
- CTA: `--primary-hover` + blanco; hover `--primary-dark`; `focus-visible` con `--primary-light`.
- Loading: skeleton. Error: copy claro + acción.
- `prefers-reduced-motion` respetado.

### Formularios (`src/components/Contact.module.css`)

- Inputs con `background: var(--background)`, borde `--border`, foco visible con acento.
- Labels visibles; no depender solo del placeholder.
- Error de campo junto al campo, en texto legible.
- Pendiente: `Contact.module.css` usa variables inexistentes (`--text-color`, `--border-color`, `--accent-color`). Corregir a los tokens oficiales.

### Paginación (`src/components/pagination.jsx`, `src/components/Pagination.module.css`)

- Implementada con botones "Anterior" y "Siguiente" y estado "Página X de Y".
- Se oculta si `totalPages <= 1`.
- `flex-wrap: wrap`, gap `0.5rem`, targets de `2.5rem` (40px).
- Botones deshabilitados en los extremos; `focus-visible` con acento.
- Sin enlaces con URL manual ni cálculo de `toString` en el cliente.

### Estados

- Loading: skeleton con la forma del contenido; evitar spinners grandes genéricos.
- Vacío: explicar qué pasó y ofrecer acción ("Limpiar filtros").
- Error: decir qué falló y cómo continuar; sin disculpas ni vaguedades.

### Footer (`src/components/footer.jsx`)

- Simple, borde superior, texto atenuado.
- Mantener `padding-inline` consistente.

---

## 5. Accesibilidad

Requisitos mínimos:

- Contraste AA 4.5:1 para texto normal.
- No usar blanco sobre `--primary-light` (`#09f`): 3.0:1. Usar `--primary-hover` (`6.82:1`) o texto oscuro.
- No usar blanco sobre `#10b981` (2.54:1). Usar texto `#06182a`.
- Placeholder `#64748b` sobre `#1e293b` = 3.07:1; no usarlo para información necesaria.
- Todo interactivo debe tener `:focus-visible` claro.
- Targets táctiles de al menos 40px en móvil.
- Iconos decorativos: `aria-hidden="true"` y `focusable="false"`.
- Listas de datos (meta, tags) como `ul`/`li`.
- Respetar `prefers-reduced-motion`.
- No transmitir estado solo por color (añadir texto/aria).

Contrastes de referencia:

| Combinación | Ratio |
| --- | --- |
| Blanco sobre `--primary-hover` `#0d5ba8` | 6.82:1 |
| Blanco sobre `--primary-dark` `#0a3d66` | 11.22:1 |
| `--text-secondary` sobre `--card-bg` | 9.85:1 |
| `--text-muted` sobre `--card-bg` | 5.71:1 |
| `--primary-light` sobre `--card-bg` | 4.88:1 |
| Blanco sobre `--primary-light` | 3.0:1 (no usar) |
| Blanco sobre `#10b981` | 2.54:1 (no usar) |

---

## 6. Copy y vocabulario

- Usar "empleos" como término principal. No alternar con "trabajos" o "vacantes" en la misma vista.
- Acción principal: "Aplicar ahora".
- Navegación: "Empleos", "Contáctanos".
- Títulos de sección en sentence case: "Descripción del puesto", "Requisitos".
- Evitar signos decorativos: `·`, `→`, "—" en metadatos.
- Textos de estado:
  - Vacío: "No hay empleos que coincidan con estos filtros. Prueba quitar algún filtro."
  - Error de listado: "No pudimos cargar los empleos. Revisa tu conexión e inténtalo de nuevo."
  - Error de detalle: "No pudimos cargar la oferta. Revisa tu conexión e inténtalo de nuevo."

---

## 7. Anti-patrones prohibidos

No introducir:

- Emojis como iconos de datos.
- Flechas "→" añadidas a enlaces/botones.
- Metadatos unidos con `·`.
- Etiquetas en MAYÚSCULAS.
- Numeración decorativa (01/02/03) si no es una secuencia real.
- Cards idénticas con el mismo radio, sombra y hover-lift para todo.
- Gradientes decorativos o glows.
- Colores hardcodeados fuera de los tokens (excepción documentada: verde `#10b981` y texto `#06182a` del badge "Nuevo").
- Selectores de posición (`nth-child`) para estilos de sección.
- Sombras para separar secciones; usar hairlines.

---

## 8. Deuda técnica conocida

| Archivo | Problema | Acción |
| --- | --- | --- |
| `Contact.module.css` | Variables inexistentes y sombra hardcodeada | Usar tokens oficiales |
| `Contact.jsx` | Usa `style.input` no definido | Definir o quitar |
| `404.jsx` | Typos: "Pagina no encntrada", "pagina" | Corregir copy |
| `index.css` | `.site-header div a` hardcodea `#334155` | Usar tokens o retirar si no se usa |
| `App.jsx` | Fallback de `Suspense` es "Cargando..." genérico | Alinear con skeleton/estado de carga |
| `LoadingSpinner.*` | Sin usos tras migrar Search a skeleton | Eliminar o reutilizar en un estado pendiente |

---

## 9. Checklist antes de entregar UI

- [ ] Usé solo tokens de `:root`.
- [ ] La vista respeta 360px, 600px, 900px y desktop.
- [ ] No hay desbordes horizontales.
- [ ] Jerarquía clara: título, dato decisivo, meta, acción.
- [ ] Un solo acento por vista.
- [ ] Contraste AA verificado.
- [ ] `:focus-visible` en todos los interactivos.
- [ ] `prefers-reduced-motion` respetado.
- [ ] Copy en español, consistente y accionable.
- [ ] Sin emojis, flechas decorativas ni `·`.
- [ ] Estilos con clases/módulos, no `nth-child`.
- [ ] `npm run build` pasa.
- [ ] `npm run lint` no añade errores nuevos (hoy hay 2 previos en hooks).

---

## 10. Referencia rápida de archivos

| Archivo | Responsabilidad |
| --- | --- |
| `src/index.css` | Tokens, body, header, hero, features, footer |
| `src/components/Header.jsx` | Navegación principal |
| `src/components/footer.jsx` | Footer global |
| `src/pages/Home.jsx` | Hero + features |
| `src/pages/Search.jsx` | Resultados, URL, estado y paginación |
| `src/pages/Search.module.css` | Estilos de resultados y estados |
| `src/components/SearchFormSection.jsx` | Formulario y filtros |
| `src/components/SearchFormSection.module.css` | Estilos del formulario y filtros |
| `src/components/JobsListings.jsx` | Lista de resultados |
| `src/components/JobCard.jsx` | Tarjeta de empleo implementada |
| `src/components/JobCard.module.css` | Estilos de la tarjeta |
| `src/pages/Detail.jsx` | Detalle de empleo (referencia) |
| `src/pages/Detail.module.css` | Estilos del detalle |
| `src/pages/Contact.jsx` | Formulario de contacto |
| `src/components/Contact.module.css` | Estilos del contacto |
| `src/components/pagination.jsx` | Lógica de paginación |
| `src/components/Pagination.module.css` | Estilos de paginación |
