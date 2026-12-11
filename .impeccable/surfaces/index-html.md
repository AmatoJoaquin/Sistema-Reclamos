---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface: App de Reclamos (PWA, index.html)

**Mode:** Operate. Una columna móvil (mostrador y escritorio de postventa); desde 900px, lista y ficha lado a lado.

**Audience / job:** equipo de postventa de la sucursal, algunos nuevos. Con el cliente adelante: encontrar su caso y decirle en qué está. En el escritorio: atender los casos de hoy (vencidos por SLA o por fecha de seguimiento), cambiar estado y mandar el WhatsApp armado, anotar y reprogramar.

**Screens:** Login (nombre + PIN) · Hoy (buscador primero + para atender hoy + en curso) · Ficha del caso · Nuevo reclamo (3 pasos) · Mis casos.

**Constraints:** API existente (`login`, `logout`, `casos`, `caso`, `buscar`, `crear`, `estado`, `actualizar`, `nota`, `producto`); transporte form → iframe → postMessage como C-Stock; sesión 7 días; offline: cola para `crear`/`nota`/`estado`/`actualizar` con requestId. Rioplatense con causa y acción. DNI/teléfono nunca en URL.

**Chosen structure:** Buscador primero (dealt lead).

**Unresolved:** alertas push (Fase 4) — la App reserva el lugar del permiso de notificaciones en "Yo", sin activarlo aún.

## Direction contract

THESIS: El mostrador responde en un toque: la pantalla abre con el buscador como objeto principal y debajo, ordenado por urgencia, lo que hay que atender hoy. Rechaza el tablero de KPIs y la lista plana por fecha.

OWN-WORLD: Familia C-Stock: fondo gris neutro, superficies blancas (grafito en oscuro) de borde fino, system-ui 750-850, cifras tabulares, íconos SVG trazo 1.8, hojas inferiores, píldoras de 44px. Color propio de la App: Petróleo Postventa (#0e6f7a claro / #2aa5b3 oscuro) en la banda superior, el borde del buscador, la pestaña activa y el botón principal, y en nada más. Estados de caso con colores fijos (pendiente gris, en gestión azul, servicio técnico naranja, listo para el cliente verde, vencido rojo). Sin degradés ni franjas laterales.

STORY: Quien usa la App entiende al primer vistazo cuántos casos hay que atender hoy y cuál primero; encuentra un cliente por nombre, DNI o N° de caso; abre la ficha y sabe qué recibe el cliente al cambiar el estado; manda el WhatsApp, anota o reprograma; carga un reclamo nuevo en 3 pasos sin capacitación.

FIRST VIEWPORT: Banda petróleo a todo el ancho: título "Reclamos", subtítulo con usuario y sincronización; dentro de la banda, el buscador de 58px (borde petróleo, texto 18px) con placeholder "Nombre, DNI o N° de caso". Debajo, encabezado "Para atender hoy" con conteo tabular grande; filas de caso de 64px (N° caso tabular, cliente, estado como chip, motivo y la barra de SLA a la derecha). Luego "En curso" con el resto. Botón principal pegajoso "Nuevo reclamo" de 56px sobre la navegación inferior (Hoy · Mis casos · Yo).

FORM: Buscador primero, posición 3 de mi lista ordenada (dealt lead). seed:dc08e577275b653f. Signature move: la barra de SLA — cada caso lleva un medidor de días usados sobre días máximos de su estado (segmentos por día), que pasa a ámbar el último día y a rojo vencido; el mismo medidor encabeza la ficha.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
