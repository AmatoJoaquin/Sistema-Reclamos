# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Igual que C-Stock: PWA en un único `index.html` sin framework ni build, `service-worker.js` versionado y `manifest.json`, publicada en GitHub Pages (repo público `Sistema-Reclamos`). Backend en `backend/` (repo privado): Google Apps Script + Google Sheets, web app `/exec` con transporte form → iframe → postMessage.

## Users

- **Equipo de postventa de una sucursal** (el responsable y sus compañeros), algunos nuevos en el puesto. Cada uno entra con su nombre y PIN; roles ADMIN y OPERARIO en la hoja USUARIOS.
- **Situaciones de uso confirmadas:**
  - **Mostrador / atención:** con el cliente adelante, dando de alta un reclamo o respondiendo cómo va su caso. Hay apuro y alguien esperando.
  - **Escritorio de postventa:** sentado, revisando los casos del día, cambiando estados, mandando WhatsApp y anotando seguimientos.
- La planilla de Google Sheets se sigue usando en PC con el mismo dato.

## Product Purpose

Gestionar los reclamos de clientes de la sucursal (productos con falla, servicio técnico, cambios) desde el alta hasta el cierre, y que ningún caso quede olvidado: cada caso tiene estado, responsable, fecha de próximo seguimiento y tiempo máximo por estado (SLA), y el sistema avisa cuál atender hoy.

Éxito: todos los días el equipo sabe qué casos atender, ningún caso supera su SLA sin que alguien lo vea, el cliente recibe avisos por WhatsApp en cada cambio de estado, y una persona nueva puede cargar y mover un caso sin capacitación.

## Positioning

Herramienta propia de la sucursal, hecha al circuito real de postventa: estados propios (Pendiente → Registrado → Recibido → servicio técnico / técnico a domicilio → Producto llegó a sucursal / Cambio autorizado → Caso resuelto → Finalizado), mensaje de WhatsApp armado para cada estado con link de reseña al resolver, catálogo de productos de la sucursal (código de 2 letras + 4 dígitos), bitácora por caso y alertas push al celular.

## Operating Context

- **Ciclo de un caso:** alta (cliente, DNI, teléfono, factura, código de producto, problema) → cambios de estado con aviso por WhatsApp al cliente → seguimiento con fecha y notas → Caso resuelto (pedido de reseña) → Finalizado → pasa a HISTORICO.
- **Alertas:** resumen diario y aviso cuando un caso vence su SLA o su fecha de seguimiento (Fase 4, push con Firebase Cloud Messaging).
- **Fuente de verdad:** la planilla (hojas SISTEMA DE RECLAMOS, HISTORICO, SEGUIMIENTO, SLA, USUARIOS, STOCK, MENSAJES).
- **WhatsApp:** la App abre `api.whatsapp.com` con el mensaje armado; el envío lo hace la persona.

## Capabilities and Constraints

- API (acciones): `login`, `logout`, `casos`, `caso`, `buscar`, `crear`, `estado`, `actualizar`, `nota`, `producto`. Sesión de 7 días; bloqueo tras 5 PIN incorrectos.
- Sin login de Google: nombre + PIN de 6 dígitos.
- Una sola sucursal.
- Términos del dominio que la UI respeta: reclamo, caso, N° de caso (`R-000123`), estado, responsable, próximo seguimiento, prioridad (Normal / Alta / Urgente), SLA ("días máximos por estado"), bitácora / seguimiento, histórico, servicio técnico, código de producto.
- Idioma: español rioplatense (voseo), con causa y acción en cada mensaje.
- Datos sensibles de clientes (DNI, teléfono): nunca en URLs ni en logs.

## Brand Commitments

- Familia visual de C-Stock (`C:\Users\Administrator\Documents\C-Stock\DESIGN.md`): misma base de tipografía, controles y temas claro/oscuro, con un color propio de Reclamos. Quien usa una App entiende la otra.
- No usa colores ni logo de la empresa.
- Voz: directa, en rioplatense, con causa y acción.

## Evidence on Hand

- Datos reales en la planilla (no se publican; el `.xlsx` local está ignorado por git).
- No hay testimonios, métricas ni capturas oficiales: no inventarlos.

## Product Principles

1. **Lo que hay que atender hoy se ve primero:** vencidos y urgentes arriba, sin tener que buscar.
2. **Una persona nueva puede operar sin capacitación:** cada acción dice qué pasa después (por ejemplo, qué mensaje recibe el cliente).
3. **Con el cliente adelante, la respuesta está a un toque:** buscar por nombre, DNI o N° de caso y ver estado y última novedad sin navegar.
4. **Nada se pierde:** cada cambio queda en la bitácora con quién y cuándo; los reintentos no duplican.
5. **La planilla es la oficina; la App es el mostrador.**

## Accessibility & Inclusion

- Objetivos táctiles de 44px o más; contraste alto.
- Respeta `prefers-reduced-motion` y los temas claro y oscuro.
