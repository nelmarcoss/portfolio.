# NMC Labs — Sistemas y proyectos digitales

**Un proyecto de [NMC Labs](https://nmclabs.dev/) · 2026.**

**[Visitar la web](https://nmclabs.dev/) · [NMC Labs](https://nmclabs.dev/)**

## Vista previa

<a href="https://nmclabs.dev/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://nmclabs.dev/profile-preview-dark.png">
    <img src="https://nmclabs.dev/profile-preview-light.png" width="960" alt="Vista previa de NMC Labs — Sistemas y proyectos digitales">
  </picture>
</a>

[Vista clara](https://nmclabs.dev/profile-preview-light.png) · [Vista oscura](https://nmclabs.dev/profile-preview-dark.png) · [Vista móvil](https://nmclabs.dev/proyectos/readme/portfolio/0016885a0e43-mobile.png)

## Qué es

Mi espacio para desarrollar aplicaciones, explorar ideas y compartir mi evolución desde las primeras webs hasta proyectos propios.

## Qué incluye

- platto, puntual, amano, estancia, apunto, atlas y tramo como proyectos destacados, con año y contexto.
- [Agenda](https://nmclabs.dev/proyectos/agenda/) reúne el registro de intervenciones, los mantenimientos y el historial de cada cliente. [Probar la demo](https://agenda.nmclabs.dev/demo).
- nodo se presenta en la sección Herramientas, junto a los proyectos interactivos, separado de las soluciones de negocio. Incluye 100 herramientas de sistemas con DNS público bajo autorización, diagnósticos e informes de correo, redes y VLAN, logs, revisión de configuraciones, soporte, accesos individuales, copias, scripts, archivos y datos. Cada herramienta tiene página propia, guía y acceso directo. Buscador, seis áreas en la navegación superior, editor de racks 2D, procesos aislados y portadas adaptadas al sistema.
- apunto: talleres de coches y motos con citas, recepción, presupuestos y adicionales, planificación de recursos, piezas, historial, cobro presencial, resguardo y mantenimiento. Demo local con avisos e importes simulados.
- estancia: reservas, cantidad de alojamientos, galerías etiquetadas, temporadas, check-in e incidencias del huésped e informes; correos en vista previa y conexiones con canales como implantación a preparar.
- amano: inventario de equipos de empresa, custodia, préstamos, mantenimiento y etiquetas QR en una demo completa.
- Puntual: presentación comercial y demo conectada de reservas y agenda para barberías y peluquerías.
- GTA VI · Cuenta atrás conserva la espera original con simulación histórica, portada de paisajes, recuerdos descargables y cronología regional; PC figura por confirmar. GTA VI y 29N son herramientas de actualidad. El especial electoral reúne sondeos con fuentes, candidaturas, cuatro elecciones, provincias y pactómetro.
- Originales de SkullScape (2023), tinyspace (2022) y El Estanque Azul (2021).
- La nueva granja, Tinyspace y Skullscape (2026), junto a sus originales y con sus casos de estudio.
- Portadas comerciales de marca, sin puntos decorativos: carta, patrimonio, ruta, agenda, mobiliario, granja, auriculares y actualidad.
- Botones de proyecto unificados: mismo cuadro, color y tamaño en destacados, actualidad y evolución.
- Diseño adaptable, tema automático y navegación por teclado.

## Agenda · Intervenciones y soporte técnico

[Ver ficha](https://nmclabs.dev/proyectos/agenda/) · [Probar la demo sin registro](https://agenda.nmclabs.dev/demo) · [Abrir Agenda](https://agenda.nmclabs.dev/)

<a href="https://agenda.nmclabs.dev/demo"><picture><source media="(prefers-color-scheme: dark)" srcset="https://nmclabs.dev/proyectos/agenda-brand-dark.webp?v=2"><img src="https://nmclabs.dev/proyectos/agenda-brand-light.webp?v=2" width="1200" height="750" alt="Inicio de Agenda con una intervención en curso, clientes frecuentes y tareas pendientes"></picture></a>

En la demo, prueba a buscar **VPN** para consultar las incidencias de un cliente y la frase que coincide en cada visita. Los datos son ficticios y se reinician al recargar.

- **Durante una visita** puedes registrar actuaciones, corregir pausas y atender una llamada en paralelo. Agenda prepara el resumen a partir de las tareas que completas.
- **En Inicio** las tarjetas se adaptan al trabajo del día. Al cerrar el último pendiente queda un acceso directo para crear otro.
- **En el calendario** puedes programar mantenimientos. El historial y las estadísticas permiten revisar la actividad por cliente y mes.

La aplicación se puede instalar en móvil y escritorio. Permite trabajar sin conexión y sincronizar al recuperar la red. La portada, el acceso y la demo cargan por separado.

## Alcance y límites

Es un portfolio público. Las capturas y la demo de Agenda usan datos ficticios. Los espacios personales de Agenda, atlas y tramo son privados. La nueva granja, Tinyspace y Skullscape se pueden visitar; sus repositorios son privados. El contacto abre la aplicación de correo del visitante.

## Tecnología

HTML, CSS y JavaScript sin dependencias de ejecución. Node.js 26.13.1 LTS para construir.

## Desarrollo y comprobación

```sh
node --check portfolio.js
node build.mjs
```

El contenido principal permanece accesible sin JavaScript. Los scripts añaden la adaptación al idioma del navegador y las mejoras de interacción.

## Publicación

La portada es la única página indexable del portfolio; los casos de evolución conservan sus enlaces y llevan `noindex`. Incluye SEO orgánico: títulos descriptivos, canónicas, vistas previas al compartir, datos estructurados, `robots.txt` y `sitemap.xml`. Las pantallas de cuenta y demos no forman parte del sitemap y llevan `noindex` cuando existen. [Guía de verificación en Search Console](docs/seo.md).

Netlify construye `main` con `node build.mjs` y publica `dist/`. Dominio: https://nmclabs.dev/. Cada aplicación se aloja de forma independiente.

## Estructura

- `index.html`, `estilos.css`, `portfolio.js`: web del portfolio.
- `proyectos/`: portadas y casos de estudio de El Estanque Azul, Tinyspace y Skullscape
- `docs/images/`: capturas para la documentación.
- `build.mjs`, `netlify.toml`: construcción y publicación.

## Autoría

Creado por **Nel**, detrás de [NMC Labs](https://nmclabs.dev/). [Perfil de GitHub](https://github.com/nelmarcoss) · [LinkedIn](https://www.linkedin.com/in/nelmarcos/).

Contacto público: [info@nmclabs.dev](mailto:info@nmclabs.dev).

Las tarjetas de Agenda, platto, atlas, tramo, GTA VI y 29N explican la idea, el reto y la decisión de diseño de cada proyecto en un desplegable cerrado al entrar.

## Idioma del sistema

La interfaz detecta los idiomas preferidos del navegador: español o inglés, con inglés como alternativa si no hay coincidencia. La traducción se incluye en los archivos de la web, sin servicios externos. Los valores de formularios y los registros no se modifican. Las URL, los datos guardados y la versión española para buscadores se mantienen.

## Portadas según el sistema

Las 14 portadas de proyectos comparten una composición de marca y producto, con ilustraciones independientes para modo claro y oscuro. `<picture>` selecciona la variante del sistema y responde a cambios de apariencia. Los proyectos originales conservan sus capturas reales dentro del mismo marco.

Para regenerarlas: `npm ci`, `npm run covers` y `npm run build`. Los archivos finales se versionan para no regenerar imágenes durante cada despliegue.

## Entorno de desarrollo

Usamos Node.js **26.13.1** y npm **12.2.3**, fijados también en Netlify. Antes de instalar:

```sh
nvm use
npm install --global npm@12.2.3
npm ci
npm test
npm run build
```

Todas las dependencias directas se han contrastado con la etiqueta estable `latest` del registro npm. Node 26.13.1 es la versión estable LTS; se excluyen las versiones alfa y beta. El entorno usa npm 12.2.3, lockfiles actualizados y versiones exactas. Se mantienen activas las comprobaciones de auditoría, los avisos de actualización y la restricción de descargas remotas de npm 12.
