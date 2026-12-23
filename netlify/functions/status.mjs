// Fixed public origins only. No user-provided hosts or query parameters.
const services = [
  "nmclabs", "platto", "puntual", "apunto", "estancia", "amano", "atlas",
  "tramo", "nodo", "agenda", "tiny", "granja", "audio", "29n", "gtacountdown",
  "estanque", "tinyspace", "skullscape", "distrito",
];
const origin = name => "https://" + (name === "nmclabs" ? "" : name + ".") + "nmclabs.dev/";
const ttl = 900;
let next = 0, cached;

async function check(name) {
  try {
    const response = await fetch(origin(name), {
      method: "HEAD", redirect: "manual", signal: AbortSignal.timeout(4500),
    });
    return {name, ok:response.ok};
  } catch {
    return {name, ok:false};
  }
}
async function status() {
  const results = await Promise.all(services.map(check));
  const ok = results.filter(x => x.ok).length;
  const time = new Intl.DateTimeFormat("es-ES", {
    timeZone:"Europe/Madrid", dateStyle:"medium", timeStyle:"short",
  }).format(new Date());
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Estado de las webs · NMC Labs</title><meta name="robots" content="noindex,follow">
  <link rel="icon" href="/favicon.ico"><link rel="stylesheet" href="/estilos.css?v=20261223">
  <script type="module" src="/system-language-init.mjs"></script></head><body>
  <header class="header wrap"><a class="sheet-brand" href="/">NMC Labs</a><a class="sheet-back" href="/">Volver al portfolio</a></header>
  <main class="wrap uptime"><h1>Estado de las webs</h1>
  <p><strong>${ok} / ${results.length}</strong> <span>portadas accesibles</span></p>
  <p>${time} · <span>Hora peninsular</span></p>
  <p>Comprobación de las portadas públicas cada 15 minutos al consultar esta página. Las funciones internas y las cuentas privadas quedan fuera de la prueba.</p>
  <ul>${results.map(({name,ok}) => `<li><a href="${origin(name)}" target="_blank" rel="noopener noreferrer">${origin(name).slice(8,-1)}</a><b class="${ok ? "online" : "unknown"}">${ok ? "Disponible" : "Sin confirmar"}</b></li>`).join("")}</ul></main></body></html>`;
}

export default async function handler(req) {
  if (req.method !== "GET" && req.method !== "HEAD") return new Response(null,{status:405});
  if (!cached || Date.now() >= next) {
    next = Date.now() + ttl * 1000;
    cached = status();
  }
  const html = await cached;
  const remaining = Math.max(0, Math.floor((next - Date.now())/1000));
  return new Response(req.method === "HEAD" ? null : html, {headers:{
    "Content-Type":"text/html; charset=utf-8",
    "Cache-Control":"public, max-age=30",
    "Netlify-CDN-Cache-Control":"public, s-maxage="+remaining,
    "Content-Security-Policy":"default-src 'self'; frame-ancestors 'none'; base-uri 'none'; object-src 'none'",
    "Referrer-Policy":"no-referrer",
    "X-Content-Type-Options":"nosniff",
  }});
}
export const config = {path:"/estado/"};
