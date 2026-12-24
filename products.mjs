import { mkdir, writeFile } from "node:fs/promises";
const products = [
  [
    "platto",
    "/demo/",
    "Restaurantes y bares",
    "De la cocina a la mesa",
    "Cambia un precio, marca un plato como agotado y revisa cómo queda la carta antes del servicio.",
    "Carta digital con QR",
    "Fotos y alérgenos",
    "Identidad del restaurante",
    "Nueva versión para imprimir la carta con los platos disponibles y sus alérgenos."
  ],
  [
    "puntual",
    "/demo/agenda/",
    "Barberías y peluquerías",
    "Un hueco para cada cliente",
    "Prueba la agenda de una barbería. Cambia una cita de profesional y revisa los turnos antes de abrir nuevas horas.",
    "Reserva desde el móvil",
    "Agenda y lista de espera",
    "Clientes y caja",
    "Arrastra una cita, confirma el cambio y consulta la ocupación de cada profesional."
  ],
  [
    "apunto",
    "/demo/",
    "Talleres mecánicos",
    "Del elevador a la entrega",
    "Recibe un vehículo, prepara un presupuesto y consulta qué verá su propietario cuando esté listo para recoger.",
    "Órdenes por vehículo",
    "Presupuestos y recambios",
    "Entrega y pago en taller",
    "El tablero agrupa las órdenes abiertas por fase y destaca las fechas vencidas."
  ],
  [
    "estancia",
    "/demo/",
    "Hoteles y casas rurales",
    "Todo listo para la llegada",
    "Consulta la disponibilidad, prepara una habitación y prueba el recorrido del huésped en un alojamiento de ejemplo.",
    "Unidades y cupos",
    "Reservas y tarifas",
    "Limpieza e incidencias",
    "Consulta la ocupación de las siete próximas noches descontando los bloqueos."
  ],
  [
    "amano",
    "/demo/resumen/",
    "Inventario de empresa",
    "Cada equipo en su sitio",
    "Prepara un kit de trabajo, registra una entrega y sigue el material desde su etiqueta QR hasta su devolución.",
    "Material y ubicaciones",
    "Préstamos y reservas",
    "Actas de entrega",
    "Compara la depreciación estimada del material a tres, cinco y siete años."
  ],
  [
    "atlas",
    "/",
    "Patrimonio personal",
    "Tu patrimonio mes a mes",
    "Organiza las cuentas y las inversiones para comparar los saldos registrados a lo largo del tiempo.",
    "Cuentas y carteras",
    "Cierres mensuales",
    "Informes y evolución",
    "El gráfico permite comparar periodos y consultar los importes por fecha."
  ],
  [
    "tramo",
    "/demo/",
    "Envíos y paquetería",
    "Una vista de tus envíos",
    "Abre un envío de ejemplo, sigue sus paradas en el mapa y localiza los paquetes que necesitan atención.",
    "Varios transportistas",
    "Rutas y avisos",
    "Historial de envíos",
    "Filtra por transportista o incidencia y consulta las entregas completadas."
  ],
  [
    "agenda",
    "/demo",
    "Soporte técnico",
    "¿Cómo lo resolví la última vez?",
    "Prueba una jornada de soporte con datos ficticios. Añade una actuación a la visita en curso, deja un mantenimiento para otro día y busca «VPN» para ver dónde se repitió la incidencia.",
    "Intervenciones y tiempos en paralelo",
    "Tareas y calendario de mantenimiento",
    "Historial y estadísticas por cliente",
    "Inicio se adapta a tu jornada. Cuando completas la última tarea, las intervenciones del día ganan espacio y puedes crear otra tarea desde la cabecera. El buscador también responde más rápido en históricos largos.",
    "Agenda"
  ],
  [
    "nodo",
    "/",
    "Herramientas de sistemas",
    "Tu mesa de trabajo",
    "Busca herramientas por tarea, organiza tus favoritas y prepara informes sin empezar de cero cada vez.",
    "Herramientas locales",
    "Seguimiento de webs",
    "Informes técnicos",
    "Mi espacio reúne tus favoritos, herramientas recientes y dominios seguidos."
  ],
  [
    "distrito",
    "/",
    "Simulador urbano",
    "De la sierra al mar",
    "Dos vecinos estrenan la primera casa. Mientras el pueblo crece, sigue a la tripulación de un pesquero o descubre qué familias pasan el día en la playa.",
    "Una comarca de 225 × 225 casillas",
    "Familias, oficios y mercados",
    "Autobuses y ferri a la isla",
    "En Distrito 1.0, una empresa quiere construir junto a la playa. ¿Apruebas un gran hotel, una posada familiar o una reserva natural? Sigue los efectos de tu decisión en el empleo y el consumo de agua.",
    "Distrito"
  ]
];

for (const [name, route, sector, title, lead, first, second, third, change, label = name] of products) {
  const demo = route !== "/";
  const folder = `dist/proyectos/${name}`;
  const points = [first, second, third].map((item, index) =>
    `<div><small>0${index + 1}</small><strong>${item}</strong></div>`
  ).join("\n      ");

  await mkdir(folder, { recursive: true });
  await writeFile(`${folder}/index.html`, `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <title>${label} · ${sector} | NMC Labs</title>
  <meta name="description" content="${lead}">
  <meta name="robots" content="noindex,follow">
  <link rel="icon" href="/favicon.ico">
  <link rel="stylesheet" href="/estilos.css?v=20261223">
  <script type="module" src="/system-language-init.mjs"></script>
  <script defer src="/brief.js"></script>
</head>
<body>
  <a class="skip-link" href="#contenido">Saltar al contenido</a>
  <header class="header wrap">
    <a class="sheet-brand" href="/" translate="no">
      <img src="/proyectos/marcas/${name}.svg" alt="" width="34" height="34">${label}
    </a>
    <a class="sheet-back" href="/#${name}-titulo">Volver al portfolio</a>
  </header>
  <main class="wrap" id="contenido">
    <section class="product-intro">
      <div>
        <strong>${sector}</strong>
        <h1>${title}</h1>
        <p>${lead}</p>
        <a class="button" href="https://${name}.nmclabs.dev${route}" target="_blank" rel="noopener noreferrer">${name === "distrito" ? "Jugar" : demo ? "Probar la demo" : "Abrir la web"}</a>
        <a class="product-more" href="#propuesta">Preparar una propuesta</a>
      </div>
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="/proyectos/${name}-brand-dark.webp">
        <img src="/proyectos/${name}-brand-light.webp" width="1200" height="750" alt="${label}" translate="no">
      </picture>
    </section>
    <div class="product-points">
      ${points}
    </div>
    <div class="product-update"><strong>Última mejora</strong>${change}</div>
    ${name === "distrito" ? `<div class="city-scenes">
      <figure><img src="/proyectos/readme/distrito-puerto.jpg" width="960" height="540" alt="Pesqueros amarrados junto al faro" loading="lazy"><figcaption>Puerto y pesca</figcaption></figure>
      <figure><img src="/proyectos/readme/distrito-playa.jpg" width="960" height="540" alt="Bañistas y sombrillas junto al puente de la costa" loading="lazy"><figcaption>Costa y turismo</figcaption></figure>
    </div>` : ""}
    <section class="request-box" id="propuesta">
      <div>
        <h2>Cuéntame qué necesitas</h2>
        <p id="request-instructions" hidden>Elige el alcance y prepara un correo para solicitar una propuesta. Podrás revisarlo antes de enviarlo.</p>
        ${demo ? "<p>Preparado para probar con datos ficticios. El despliegue para tu negocio se valora por separado.</p>" : ""}
        <a href="mailto:info@nmclabs.dev">info@nmclabs.dev</a>
      </div>
      <form data-product="${label}" aria-describedby="request-instructions" hidden>
        <label>Tipo de proyecto
          <select name="scope">
            <option value="brand">Adaptar a mi marca</option>
            <option value="integration">Conectar con otro sistema</option>
            <option value="custom">Desarrollar una solución a medida</option>
          </select>
        </label>
        <label>Necesidades del proyecto
          <textarea maxlength="480" name="brief"></textarea>
        </label>
        <button class="button" type="submit">Preparar correo</button>
      </form>
    </section>
  </main>
  <footer class="wrap">
    <a href="/">NMC Labs</a> · <a href="/estado/">Estado de las webs</a>
  </footer>
</body>
</html>
`);
}
