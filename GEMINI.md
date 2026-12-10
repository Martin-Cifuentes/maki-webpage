Especificación Técnica: Página Web Minimalista (Next.js)

1. Visión General

Construir una página web minimalista, moderna y ultrarrápida desarrollada en Next.js configurada para exportación estática. Por ahora, el sitio funcionará como una carta de presentación limpia con dos vistas o secciones principales:

Home: Pantalla de inicio con una animación de bienvenida simple pero atractiva.

Downloads: Una sección dedicada con un único botón de descarga destacado para una aplicación puntual.

Nota de arquitectura: El código debe mantenerse modular y limpio para permitir agregar fácilmente en el futuro nuevas secciones (música, serie animada, libro Lejos de Yará, cómics, juegos de mesa).

2. Stack Tecnológico y Configuración Obligatoria

Framework: Next.js (App Router, última versión estable).

Lenguaje: TypeScript.

Estilos: Tailwind CSS.

Animaciones: Framer Motion (framer-motion) o animaciones CSS nativas fluidas.

Iconografía: Lucide React (lucide-react).

Configuración de Exportación Estática (next.config.ts o next.config.mjs):
Es obligatorio configurar Next.js para generar archivos estáticos puros compatibles con Cloudflare Pages:

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;


3. Diseño Visual (UI/UX)

Estética: Minimalista oscuro (Dark Studio), limpio y centrado en la tipografía y el movimiento sutil.

Paleta de colores:

Fondo principal: #09090B (negro profundo).

Superficie / Tarjeta de descarga: #121216 con borde sutil border-white/10.

Texto principal: #FAFAFA.

Texto secundario: #A1A1AA.

Acento principal: #06B6D4 (Cian) o un gradiente sutil cian-violeta para detalles interactivos.

Tipografía: Plus Jakarta Sans o Inter (via next/font/google).

Navegación: Una barra superior flotante minimalista con enlaces suaves entre Home y Downloads (puede ser navegación por anclas #home y #downloads en una sola página fluida, o rutas / y /downloads; priorizar navegación fluida y sin recargas).

4. Especificación de Secciones

4.1. Home (Bienvenida Animada)

Layout: Pantalla completa (min-h-screen), contenido perfectamente centrado vertical y horizontalmente.

Animación:

Un fondo ambiental sutil (por ejemplo, un resplandor radial suave o malla animada muy discreta que no distraiga).

Entrada escalonada (staggered fade-in + slide-up) del título principal de bienvenida, un subtítulo breve que presente al creador y un indicador o botón sutil para bajar/ir a la sección de descargas.

Rendimiento: La animación debe ejecutarse a 60fps usando propiedades aceleradas por GPU (opacity, transform).

4.2. Downloads (Descarga de Aplicación)

Layout: Sección limpia y enfocada, centrada en una tarjeta principal de producto.

Contenido de la tarjeta:

Icono o emblema minimalista de la aplicación.

Nombre de la aplicación (usar placeholder configurable, ej. "Life Manager" o "App Principal").

Breve descripción de una o dos líneas sobre qué hace la aplicación.

Metadatos técnicos discretos: Versión (ej. v1.0.0), Sistema Operativo (ej. Windows / macOS), y tamaño aproximado del archivo.

Botón único de descarga: Un botón principal grande, con buen contraste y efecto hover agradable, que apunte a una constante configurable en el código (pensada para pegar ahí la URL pública de Cloudflare R2).

Configuración centralizada: Crear un archivo src/config/site.ts donde se definan fácilmente el nombre de la app, descripción, versión y la downloadUrl (poner # o una URL de ejemplo comentada por ahora) para que actualizar el enlace sea cuestión de editar una sola línea.

5. Criterios de Aceptación

Al ejecutar npm run build, Next.js genera sin errores la carpeta out/ con los archivos estáticos.

Diseño 100% responsivo (se ve igual de bien en móvil que en escritorio).

Código limpio, sin dependencias innecesarias, y un README.md corto indicando dónde cambiar la URL de descarga (src/config/site.ts).