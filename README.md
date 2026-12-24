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

[Vista clara](https://nmclabs.dev/profile-preview-light.png) · [Vista oscura](https://nmclabs.dev/profile-preview-dark.png) · [Vista móvil](https://nmclabs.dev/proyectos/readme/portfolio/b26872915857-mobile.png)

## Qué es

Mi espacio para desarrollar aplicaciones, explorar ideas y compartir mi evolución desde las primeras webs hasta proyectos propios.

## Qué incluye

La galería reúne 15 proyectos. Puedes elegir entre cuadrícula y lista, filtrar por categoría y desplegar cada tarjeta para conocer su historia. Las ilustraciones enlazan con las webs. Los nombres con flecha llevan a la presentación del producto o a la historia del rediseño. Cada tarjeta ofrece un acceso directo a la demo pública si existe o a la web actual. Los originales siguen disponibles en «Antes y después».

- **Aplicaciones** para cartas digitales (platto), reservas (puntual), inventario (amano), talleres (apunto), alojamientos (estancia), patrimonio (atlas) y envíos (tramo).
- **Herramientas** de sistemas (nodo) y asistencia técnica (Agenda), junto con los proyectos interactivos GTA VI y 29N.
- **Rediseños** de Tinyspace, El Estanque Azul y Skullscape, con las dos versiones de cada web y sus casos de estudio.
- **Juegos** de simulación urbana con Distrito.
- [Estado de las webs](https://nmclabs.dev/estado/) con la disponibilidad de las portadas públicas.

Sin JavaScript se muestran todos los proyectos, las fichas y los enlaces de contacto. Los filtros y el formulario para preparar el correo se activan al cargar sus scripts. La web sigue las preferencias del sistema para el modo oscuro y la reducción de movimiento.

## Distrito 1.2 · Simulador urbano

[Ver ficha](https://nmclabs.dev/proyectos/distrito/) · [Jugar a Distrito](https://distrito.nmclabs.dev/)

<a href="https://distrito.nmclabs.dev/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://nmclabs.dev/proyectos/distrito-brand-dark.webp"><img src="https://nmclabs.dev/proyectos/distrito-brand-light.webp" width="1200" height="750" alt="Vista de la ciudad y sus barrios en Distrito"></picture></a>

Todo empieza con una casa y dos vecinos. La ciudad se construye sola y tú puedes seguir a los vecinos y participar en decisiones del ayuntamiento. Abre **Diario → Archivo de la ciudad** para comparar la primera vivienda y los barrios de hoy. Pulsa **3D** para recorrer el pueblo, girar la cámara y acercarte al puerto. La luz sigue la hora local del municipio y el terreno usa texturas fotográficas.

| El pueblo | El puerto |
| --- | --- |
| ![Las calles del pueblo en 3D](https://nmclabs.dev/proyectos/readme/distrito-pueblo3d.jpg) | ![Vista en 3D del puerto pesquero](https://nmclabs.dev/proyectos/readme/distrito-puerto3d.jpg) |

En **Territorio → Ciudades comerciales** puedes comparar los precios y las existencias de cuatro municipios simulados. Vega del Cierzo y Peña Alta comercian por carretera. Puerto del Sur y Dos Mares lo hacen por mar. Si das prioridad a una ruta, revisa las operaciones del mes para ver cómo cambian las compras y los gastos de transporte.

De esos mismos municipios llegan visitantes. En la ficha de cada visitante puedes ver su itinerario, cuánto ha gastado y qué lugar recuerda del viaje. Si vuelve, puedes consultar sus estancias anteriores.

En [distrito.nmclabs.dev](https://distrito.nmclabs.dev/) puedes volver a tu ciudad desde otro dispositivo con tu usuario y contraseña. Si ya jugabas antes de la versión 1.0, empezarás en una comarca nueva y podrás descargar tu ciudad anterior.

## Agenda · Intervenciones y soporte técnico

[Ver ficha](https://nmclabs.dev/proyectos/agenda/) · [Probar la demo sin registro](https://agenda.nmclabs.dev/demo) · [Abrir Agenda](https://agenda.nmclabs.dev/)

<a href="https://agenda.nmclabs.dev/demo"><picture><source media="(prefers-color-scheme: dark)" srcset="https://nmclabs.dev/proyectos/agenda-brand-dark.webp?v=2"><img src="https://nmclabs.dev/proyectos/agenda-brand-light.webp?v=2" width="1200" height="750" alt="Inicio de Agenda con una intervención en curso, clientes frecuentes y tareas pendientes"></picture></a>

En la demo, prueba a buscar **VPN** para consultar las incidencias de un cliente y la frase que coincide en cada visita. Los datos son ficticios y se reinician al recargar.

- **Durante una visita** puedes registrar actuaciones, corregir pausas y atender una llamada en paralelo. Agenda prepara el resumen a partir de las tareas que completas.
- **En Inicio** las tarjetas se adaptan al trabajo del día. Al cerrar el último pendiente queda un acceso directo para crear otro.
- **En el calendario** puedes programar mantenimientos. El historial y las estadísticas permiten revisar la actividad por cliente y mes.

La aplicación se puede instalar en móvil y escritorio. Permite trabajar sin conexión y sincronizar al recuperar la red. La portada, el acceso y la demo cargan por separado.

## Alcance y límites

Es un portfolio público. Las capturas y la demo de Agenda usan datos ficticios. Los espacios personales de Agenda y atlas son privados. La nueva granja, Tinyspace y Skullscape se pueden visitar; sus repositorios son privados. El contacto abre la aplicación de correo del visitante.

## Tecnología

HTML, CSS y JavaScript sin dependencias de ejecución. Node.js 26.13.1 LTS para construir.

## Desarrollo y comprobación

```sh
npm test
npm run build
```

El contenido principal permanece accesible sin JavaScript. Los scripts añaden la adaptación al idioma del navegador y las mejoras de interacción.

## Publicación

La portada es la única página indexable del portfolio; los casos de evolución conservan sus enlaces y llevan `noindex`. Incluye SEO orgánico: títulos descriptivos, canónicas, vistas previas al compartir, datos estructurados, `robots.txt` y `sitemap.xml`. Las pantallas de cuenta y demos no forman parte del sitemap y llevan `noindex` cuando existen. [Guía de verificación en Search Console](docs/seo.md).

Netlify construye `main` con `node build.mjs` y publica `dist/`. Dominio: https://nmclabs.dev/. Cada aplicación se aloja de forma independiente.

## Estructura

- `index.html`, `estilos.css`, `portfolio.js`: web del portfolio.
- `ilustraciones/` y `fonts/`: imágenes WebP de la portada y fuentes locales. Consulta [la procedencia de los recursos](ASSET-PROVENANCE.md).
- `products.mjs` y `brief.js`: generación de las diez fichas y preparación del correo de contacto.
- `proyectos/`: portadas y casos de estudio de El Estanque Azul, Tinyspace y Skullscape
- `docs/images/`: capturas para la documentación.
- `build.mjs`, `netlify.toml`: construcción y publicación.

## Autoría

Creado por **Nel**, detrás de [NMC Labs](https://nmclabs.dev/). [Perfil de GitHub](https://github.com/nelmarcoss) · [LinkedIn](https://www.linkedin.com/in/nelmarcos/).

Contacto público: [info@nmclabs.dev](mailto:info@nmclabs.dev).

## Idioma del sistema

La interfaz detecta los idiomas preferidos del navegador: español o inglés, con inglés como alternativa si no hay coincidencia. La traducción se incluye en los archivos de la web, sin servicios externos. Los valores de formularios y los registros no se modifican. Las URL, los datos guardados y la versión española para buscadores se mantienen.

## Portadas según el sistema

Las imágenes dentro de las fichas y los desplegables de la galería tienen variantes para modo claro y oscuro. `<picture>` selecciona la variante del sistema y responde a cambios de apariencia. Los proyectos originales conservan sus capturas reales dentro del mismo marco.

Para regenerar las portadas que prepara `scripts/build-project-covers.mjs` (independientes de las ilustraciones de la galería), ejecuta `npm ci`, `npm run covers` y `npm run build`. Los archivos finales se versionan para no regenerar imágenes durante cada despliegue.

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
