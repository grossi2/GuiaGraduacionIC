# Guía de Trabajo de Graduación y PPS — Ingeniería en Computación (FACET – UNT)

> **Aviso importante:** Este sitio es una guía orientativa elaborada únicamente a título de ayuda para estudiantes y **no cuenta con aval oficial** de la FACET ni de la UNT. Siempre rige el [Reglamento Oficial de Trabajos de Graduación](https://www.facet.unt.edu.ar/ingcomputacion/wp-content/uploads/sites/10/2015/11/Nuevo-Reglamento-Trabajos-de-Graduacion-2015.pdf) de la carrera.

**Sitio web (GitHub Pages):** https://grossi2.github.io/GuiaGraduacionIC/

## Contenido del sitio

- **⚡ Inicio:** Proceso de Ingenierización con barra de progreso y recorrido visual rápido en 14 pasos.
- **🗺️ 7 Etapas:** Hoja de ruta completa con responsabilidades separadas (**Alumno**, **Tutor**, **Jurado** y **Facultad / Comisión**), checklist y consejos prácticos.
- **⚠️ Excepciones:** Prórroga de plazo, inicio sin correlativas, seminario/propuesta observada, cambio de Jurado o Tutor, trabajo en empresa o con otra carrera FACET.
- **📐 Formato:** Checklist interactivo de las pautas de formato del Informe Final (Apartado 4).
- **✉️ Plantillas:** Modelos orientativos de correos, notas y cartel listos para copiar.
- **🎬 Defensas:** Videos de defensas anteriores y acceso a la playlist oficial de YouTube.
- **💼 PPS:** Apartado independiente para Práctica Profesional Supervisada (200 hs, Módulos I–VII, firmas, convenios, trabajo equivalente y enlaces oficiales).
- **📄 Anexos y Webs:** Enlaces directos a los reglamentos, anexos, autoridades y docentes en `facet.unt.edu.ar` + cómo firmar digitalmente.

## Estructura (100% estática, sin paso de build)

```text
GuiaGraduacionIC/
├── index.html       # Interfaz responsiva por pestañas (modo claro/oscuro)
├── css/styles.css   # Estilos complementarios e impresión
├── js/data.js       # Contenido centralizado y fácil de editar
├── js/app.js        # Lógica interactiva sin dependencias externas
└── README.md
```

## Cómo probar en local

```bash
python3 -m http.server 8090
```

Luego abrir `http://localhost:8090`.

---

*Elaborado por Mg. Ing. Guillermo Rossi · Cátedra de Ingeniería en Software (FACET – UNT).*
