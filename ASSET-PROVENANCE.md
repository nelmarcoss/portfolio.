# Portadas del portfolio

- Composición e ilustraciones originales de NMC Labs: `scripts/build-project-covers.mjs`. Las variantes claras y oscuras se componen por separado, con superficies, líneas y colores específicos; no se aplica un filtro a una única imagen.
- Fotos de producto y granja: imágenes de demostración generadas y revisadas en los proyectos amano, Platto, Tinyspace, El Estanque Azul y Skullscape, conservadas en `proyectos/cover-assets/` para reproducir las portadas.
- GTA VI: imagen oficial de Jason publicada por Rockstar Games, reutilizada del proyecto independiente GTA Countdown. Rockstar Games y Take-Two conservan sus derechos. Portada identificada como proyecto de fans.
- Originales: capturas reales de las primeras webs, conservadas dentro de un marco claro u oscuro.

- estancia: portada comercial original en variantes clara y oscura, con calendario ilustrativo y fotografía generada con IA para el ejemplo de Finca del Río. No es una captura de la web.

- nodo: identidad y composición originales de NMC Labs, reutilizadas del producto publicado; variantes clara y oscura.
- `proyectos/readme/`: copias de las imágenes ya usadas en los README de los proyectos. El manifiesto `docs/readme-images.json` identifica su origen y huella. Solo se publican las imágenes de presentación, sin código de los repositorios privados.

- nodo v3: composición original en grafito y azul con calculadora de subredes, JSON y huellas de archivos; `nmclabs-nodo/scripts/brand.mjs` permite regenerar las variantes y el favicon.

- nodo v4: símbolo de conexiones original generado para el producto y portadas clara/oscura de 65 herramientas. Fuente conservada en `nmclabs-nodo/assets/brand-source.png`; composición y exportación de iconos mediante `scripts/brand.mjs`.

- nodo v5: las portadas conservan el símbolo de conexiones e incorporan el catálogo de 72 herramientas.

- nodo v6: portadas de 100 herramientas, con el símbolo de conexiones y variantes del sistema conservadas.

- nodo · 24/11/2026: portadas clara y oscura de la interfaz verde, con composiciones de contraseñas, DNS y plano esquemático de rack 2D. Ilustración vectorial original reproducible en `nmclabs-nodo/scripts/cover-focus.mjs`, sin fotografías de fabricantes.

- 24/11/2026: nodo, amano y apunto comparten la composición de atlas y el resto de proyectos: categoría, marca, titular, funciones y tarjeta de producto. Las tres portadas se regeneran con `node scripts/build-project-covers.mjs nodo amano apunto`; nodo conserva contraseñas, DNS y rack.

- Agenda · Las dos portadas WebP de 1200 × 750 muestran la pantalla de Inicio de la demo con datos ficticios y los temas claro y oscuro del sistema.

- Distrito · Las portadas WebP de 1200 × 750 muestran el juego de día y de noche. El símbolo de la ficha procede del icono original de Distrito. La ilustración de la galería se dibujó en SVG y se exportó desde `scripts/distrito.svg`.

## Galería y presentación

- Las ilustraciones de `ilustraciones/` se generaron con IA para el portfolio y se optimizaron en WebP. La imagen del ordenador se sirve en dos tamaños. Las miniaturas en tinta se integran sobre fondos de color mediante CSS. Las capturas y portadas de producto se conservan dentro de las fichas y los desplegables.
- Las fuentes locales DM Sans (variable) y Newsreader (cursiva, peso 450 y tamaño óptico 72) proceden de los paquetes de Fontsource para alfabeto latino. Los archivos de licencia SIL Open Font License 1.1 se incluyen en `fonts/`.
- Las vistas previas de la web y de la documentación se capturaron en Chromium con la interfaz en español.
