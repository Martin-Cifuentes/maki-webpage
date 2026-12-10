# Studio — Página Web Minimalista

Sitio web estático construido con **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion** y **Lucide React**, configurado para exportación estática (`out/`) compatible con **Cloudflare Pages**.

## Configurar la URL de descarga

Para actualizar el enlace de descarga de la aplicación (por ejemplo, hacia un bucket público de **Cloudflare R2**) o modificar su nombre, versión, sistema operativo y tamaño, edita una sola línea en:

```
src/config/site.ts
```

Dentro del objeto `featuredApp`, cambia el valor de `downloadUrl`:

```ts
downloadUrl: "https://tu-bucket.r2.dev/tu-aplicacion.exe",
```

## Comandos principales

```bash
# Servidor de desarrollo local
npm run dev

# Generar exportación estática en la carpeta out/
npm run build
```

## Despliegue en Cloudflare Pages

1. Conecta el repositorio o sube la carpeta generada `out/`.
2. Comando de compilación: `npm run build`
3. Directorio de salida: `out`
