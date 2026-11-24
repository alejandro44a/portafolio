---
fecha: 2026-11-23
tags: [proceso, contenido, contacto]
estado: en revisión (sin publicar)
---

# Actualización de experiencia y contacto

Volver a [[Inicio]]

## Qué se hizo

- **Trayectoria**: se quitó MESA; orden Amazon → Banorte → CTR Scientific.
- **Semestre**: 7mo en el hero y "séptimo semestre" en Sobre mí. El titular "Soy Alejandro…" no se tocó.
- **Capacidades**: dos tarjetas nuevas, *IA & Automatización* y *CRM & Soporte*; la cuadrícula pasa a 3 columnas.
- **Contacto**: el botón de la barra y el teléfono abren WhatsApp; "Escríbeme" abre Gmail. Teléfono actualizado.
- **Títulos**: la cursiva de Proyectos y Trayectoria pasa a la "t" (estaba en la "c").

Archivos: `src/data.ts`, `src/sections/` (About, Experience, Footer, Skills, TopBar, Work), `src/pet/ClaudePet.tsx`.

> [!warning] Archivos privados
> Los documentos de auditoría y las demos se excluyen del grafo (`.graphifyignore`) y de git (`.git/info/exclude`, solo en este equipo). El repo es público: no usar `git add -f` con ellos.

## Iteración: proyecto MCP y agujero negro

- **Proyecto MCP para CRM**: primero en `src/data.ts`, así que queda al centro por defecto. Portada ilustrada propia en `src/components/McpScene.tsx` (SVG animado, sin WebGL), también en el modal.
- **Agujero negro**: shader en `src/pet/BlackHole.tsx`. `src/pet/ClaudePet.tsx` lleva la historia con cuatro fases: `free`, `in`, `out`, `docked`. Se activa según la posición del carrusel en pantalla.
- **Estado compartido**: `html[data-clawd]` (`free`, `docked`, `hidden`). Si Clawd no está acoplado a la tarjeta central, se ve el Clawd en SVG.
- **Formación** usa el título grande. Se agregaron Antigravity y n8n. El globo de texto ya no se sale de la pantalla.

> [!note] Decisiones
> La ilustración es original: la imagen de referencia tiene derechos de autor. El proyecto dice "CRM corporativo", sin empresa, cifras ni datos.

Pendiente: probar con *prefers-reduced-motion* y publicar.

## Iteración: textos

- Trayectoria en orden CTR Scientific → Banorte → Amazon.
- Titular de Sobre mí: "apasionado por las nuevas tecnologías, la IA y el desarrollo de software". Interlineado un poco mayor para que los acentos no choquen y "./desde 2022" sin cortes.
- Descripción del MCP en primera persona ("Desarrollé un servidor…").
