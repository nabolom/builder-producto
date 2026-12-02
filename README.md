# Builder Producto

Plantilla para el producto que cada persona construye durante el programa
**Desarrollo de producto con IA · DIT**. Un problema real de tu proyecto, un prototipo
que se abre en el navegador y una demo de seis minutos en el Demo Day.

`Next.js` · `TypeScript` · `Tailwind` · `Supabase` · `Vercel`

## Cómo empiezas

1. Arriba, en **Use this template → Create a new repository**. Ponle el nombre de tu producto y márcalo como privado.
2. Clona tu repo nuevo y entra a la carpeta: `git clone https://github.com/TU-USUARIO/TU-PRODUCTO.git` y luego `cd TU-PRODUCTO`.
3. Instala y abre: `npm install` y `npm run dev`. Entra a http://localhost:3000.
4. Copia `.env.example` como `.env.local` y llena los valores cuando tengas Supabase.

## Qué trae

| Pieza | Para qué |
| --- | --- |
| `app/page.tsx` | La pantalla de inicio. Aquí vive tu producto. |
| `app/api/saludo/route.ts` | Una ruta de servidor de ejemplo. |
| `CLAUDE.md` y `AGENTS.md` | Las reglas del mentor: stack, datos y secretos. |
| `.env.example` | Los nombres de las variables, sin valores. |
| `.github/workflows/revision.yml` | Revisa que no subas llaves por error. |

## Reglas de la casa

- Los secretos viven en `.env.local` y en Vercel. Nunca en el código.
- `main` es la versión que funciona. Trabajas en una rama y abres un pull request.
- Los datos de personas no entran al repo. Si necesitas probar, usa datos con la misma forma y sin nombres.
