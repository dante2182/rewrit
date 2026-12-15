<div align="center">

# Rewrit

Catálogo de herramientas reescritas en lenguajes rápidos (Rust, Go, Zig).

[Reportar problema](https://github.com/dante2182/rewrit/issues) · [Contribuir](#contribuir)

</div>

## ¿Qué es Rewrit?

Rewrit reúne alternativas modernas de herramientas conocidas, reimplementadas en lenguajes de alto rendimiento. Cada entrada muestra qué reemplaza, en qué lenguaje está escrita y (cuando aplica) una comparación de rendimiento.

## Características

- Catálogo con búsqueda y filtros por categoría y lenguaje.
- Página de detalle por herramienta (descripción, ventajas, benchmark y especificaciones).
- Tema claro/oscuro.
- Transiciones de vista entre la tarjeta y el detalle (View Transitions).
- Datos estáticos en JSON, fáciles de extender mediante PR.

## Stack

- [Next.js](https://nextjs.org/) (App Router) + [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [next-themes](https://github.com/pacocoursey/next-themes)

## Requisitos

- Node.js `>= 24` (ver `.nvmrc`)
- [pnpm](https://pnpm.io/) (`pnpm@12.18.0`, ver `packageManager` en `package.json`)

## Desarrollo local

```bash
# 1. Clona el repositorio
git clone https://github.com/dante2182/rewrit.git
cd rewrit

# 2. Instala dependencias
pnpm install

# 3. Levanta el servidor de desarrollo
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Scripts disponibles

| Script              | Descripción                                    |
| ------------------- | ---------------------------------------------- |
| `pnpm dev`          | Inicia el servidor de desarrollo               |
| `pnpm build`        | Genera el build de producción                  |
| `pnpm start`        | Sirve el build de producción                   |
| `pnpm typecheck`    | Revisa tipos con TypeScript                    |
| `pnpm lint`         | Ejecuta ESLint                                 |
| `pnpm lint:fix`     | Ejecuta ESLint y corrige lo posible            |
| `pnpm format`       | Formatea el código con Prettier                |
| `pnpm format:check` | Verifica el formato con Prettier               |
| `pnpm test`         | Ejecuta los tests                              |
| `pnpm check`        | Ejecuta typecheck + lint + format:check + test |

## Estructura del proyecto

```text
app/           Rutas y layout (App Router)
components/    Componentes de UI (home, tools, layout, submit)
data/          Catálogo en JSON (tools, categories, languages)
lib/           Acceso a datos y filtrado
types/         Tipos TypeScript compartidos
utils/         Utilidades
public/logos/  Logos de las herramientas
```

## Contribuir

¿Conoces una alternativa más rápida? Las contribuciones se hacen mediante Pull Request.

### Cómo agregar una herramienta

1. Haz fork del repositorio y crea una rama.
2. Agrega la entrada en `data/tools.json`.
3. (Opcional) Agrega el logo en `public/logos/` (SVG preferido) y referencia la ruta en `logo`.
4. Ejecuta `pnpm check` y verifica que pase.
5. Abre un Pull Request describiendo la herramienta y qué reemplaza.

### Plantilla de entrada (`data/tools.json`)

```json
{
  "slug": "my-tool",
  "name": "My Tool",
  "logo": "/logos/my-tool.svg",
  "tagline": "Una frase corta que explique qué hace.",
  "description": "Descripción detallada de la herramienta y por qué es más rápida.",
  "language": "rust",
  "category": "cli-terminal",
  "replaces": ["Herramienta original"],
  "speedupBadge": "10x más rápido",
  "advantages": ["Ventaja 1", "Ventaja 2"],
  "specs": {
    "license": "MIT",
    "platforms": ["Linux", "macOS", "Windows"],
    "githubStars": 0,
    "repoUrl": "https://github.com/owner/my-tool",
    "websiteUrl": "https://example.com"
  },
  "relatedSlugs": [],
  "logoLight": "/light/applogo.svg",
  "logoDark": "/dark/applogo.svg"
}
```

### Campos

| Campo          | Requerido | Descripción                                                                                                                    |
| -------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `slug`         | Sí        | Identificador único en minúsculas y con guiones.                                                                               |
| `name`         | Sí        | Nombre visible.                                                                                                                |
| `tagline`      | Sí        | Frase corta que explique qué hace.                                                                                             |
| `description`  | Sí        | Descripción breve de la herramienta y su ventaja.                                                                              |
| `language`     | Sí        | `rust`, `go` o `zig` (debe existir en `data/languages.json`).                                                                  |
| `category`     | Sí        | Debe existir en `data/categories.json` (`cli-terminal`, `bundlers-linters`, `web-runtimes`, `database-infra`, `system-utils`). |
| `replaces`     | Sí        | Lista de herramientas que reemplaza.                                                                                           |
| `logo`         | No        | Ruta al logo en `public/logos/` (SVG preferido).                                                                               |
| `speedupBadge` | No        | Texto corto del rendimiento (ej. `10x más rápido`).                                                                            |
| `benchmark`    | No        | Comparación `{ metricLabel, toolTime, originalTime, originalName, ratioPercent }`.                                             |
| `advantages`   | No        | Lista de ventajas.                                                                                                             |
| `specs`        | No        | `{ license, platforms, githubStars, repoUrl, websiteUrl }`.                                                                    |
| `relatedSlugs` | No        | Slugs de herramientas relacionadas del catálogo.                                                                               |

Antes de abrir el PR, confirma que el `slug` sea único y que categoría/lenguaje existan en sus archivos JSON.

## Convención de commits

Formato:

```text
<emoji> <tipo>(<alcance opcional>): <descripción breve>
```

- Descripción en infinitivo o imperativo, en minúscula y sin punto final.
- Máximo ~72 caracteres.
- Un commit = un cambio lógico.

| Tipo       | Emoji | Uso                                                 |
| ---------- | :---: | --------------------------------------------------- |
| `feat`     |  ✨   | Nueva funcionalidad.                                |
| `fix`      |  🐛   | Corrección de un error.                             |
| `hotfix`   |  🚑   | Corrección urgente en producción.                   |
| `refactor` |  ♻️   | Reestructurar código sin cambiar su comportamiento. |
| `chore`    |  🔧   | Mantenimiento, configuración, dependencias.         |
| `release`  |  🚀   | Publicar una versión o desplegar.                   |
| `docs`     |  📝   | Documentación.                                      |
| `style`    |  🎨   | Formato o estilos/UI (sin cambiar lógica).          |
| `test`     |  ✅   | Añadir o actualizar pruebas.                        |
| `perf`     |  ⚡   | Mejorar rendimiento.                                |

### Ejemplos

```text
✨ feat(form): añadir formulario de contacto
🐛 fix(email-validation): corregir validación del correo electrónico
📝 docs(readme): actualizar instrucciones de instalación
```

## Licencia

Distribuido bajo la licencia [MIT](./LICENSE).
