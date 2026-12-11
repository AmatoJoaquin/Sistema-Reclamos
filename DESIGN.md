---
name: Reclamos
description: El mostrador de postventa en un toque; buscador primero, lo de hoy ordenado por urgencia y el SLA a la vista en cada caso.
colors:
  brand: "#0e6f7a"
  brand-hover: "#0b5c65"
  brand-soft: "#e3f2f4"
  on-brand: "#ffffff"
  bg: "#f4f5f7"
  surface: "#ffffff"
  surface-2: "#f7f8fa"
  surface-3: "#eef1f5"
  line: "#d9dee6"
  line-soft: "#eef0f3"
  card-border: "#e3e6eb"
  ink: "#0f172a"
  ink-2: "#334155"
  muted: "#536072"
  danger: "#b42318"
  danger-ink: "#a3201a"
  sla-off: "#dfe3ea"
  sla-ok: "#64748b"
  sla-warn: "#b26200"
  sla-bad: "#b42318"
  state-gray-bg: "#eef0f3"
  state-gray-ink: "#4a5565"
  state-gray-line: "#d4d9e1"
  state-blue-bg: "#e6eefc"
  state-blue-ink: "#1849a3"
  state-blue-line: "#bcd0f3"
  state-orange-bg: "#fff1e0"
  state-orange-ink: "#8a4a05"
  state-orange-line: "#f2cd9b"
  state-green-bg: "#e7f6ed"
  state-green-ink: "#17613b"
  state-green-line: "#b7e0c8"
  state-green2-bg: "#c9ecd8"
  state-green2-ink: "#0d4d29"
  state-green2-line: "#6fc496"
  red-bg: "#fdeceb"
  red-ink: "#a3201a"
  red-line: "#f3b9b5"
  amber-bg: "#fff5df"
  amber-ink: "#80520a"
  amber-line: "#f0d9a0"
  brand-dark: "#2aa5b3"
  brand-hover-dark: "#4cbac7"
  brand-soft-dark: "#132b2f"
  on-brand-dark: "#04181b"
  bg-dark: "#0f1115"
  surface-dark: "#171a1f"
  surface-2-dark: "#1c2026"
  surface-3-dark: "#232830"
  line-dark: "#333943"
  line-soft-dark: "#22262d"
  card-border-dark: "#262b33"
  ink-dark: "#eef1f5"
  ink-2-dark: "#c9d0da"
  muted-dark: "#9aa3b2"
  danger-dark: "#ff7b72"
  danger-ink-dark: "#ff9a92"
  sla-off-dark: "#2c323b"
  sla-ok-dark: "#8a94a4"
  sla-warn-dark: "#f0a649"
  sla-bad-dark: "#ff7b72"
  state-gray-bg-dark: "#232830"
  state-gray-ink-dark: "#b4bcc8"
  state-blue-bg-dark: "#18243b"
  state-blue-ink-dark: "#9bbcff"
  state-orange-bg-dark: "#33261a"
  state-orange-ink-dark: "#f5b46a"
  state-green-bg-dark: "#173528"
  state-green-ink-dark: "#86e0b1"
  state-green2-bg-dark: "#1f4a35"
  state-green2-ink-dark: "#a8f0c8"
  red-bg-dark: "#3a1a19"
  red-ink-dark: "#ff9a92"
  amber-bg-dark: "#342a16"
  amber-ink-dark: "#f0c773"
typography:
  display:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "30px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  count:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "28px"
    fontWeight: 850
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontFeature: "tnum"
  headline:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "24px"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  band-title:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "20px"
    fontWeight: 750
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  search-input:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "18px"
    fontWeight: 600
  title:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "16px"
    fontWeight: 800
    lineHeight: 1.25
  row-name:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "16px"
    fontWeight: 750
    lineHeight: 1.25
  body:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.45
    fontFeature: "tnum"
  meta:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "13px"
    fontWeight: 400
  label:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "12px"
    fontWeight: 700
rounded:
  sla-seg: "2px"
  sla-seg-big: "3px"
  md: "12px"
  lg: "14px"
  sheet: "18px"
  band: "22px"
  pill: "999px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "10px"
  lg: "14px"
  xl: "16px"
  touch: "44px"
components:
  band:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.on-brand}"
    typography: "{typography.band-title}"
    rounded: "{rounded.band}"
  search-input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.search-input}"
    rounded: "{rounded.lg}"
    height: "58px"
  button-primary:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.on-brand}"
    rounded: "{rounded.lg}"
    height: "48px"
    padding: "0 18px"
  button-primary-hover:
    backgroundColor: "{colors.brand-hover}"
  button-primary-big:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.on-brand}"
    rounded: "{rounded.lg}"
    height: "56px"
  button-secondary:
    backgroundColor: "{colors.surface-3}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    height: "48px"
  button-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    height: "48px"
  button-danger:
    backgroundColor: "{colors.danger}"
    textColor: "{colors.on-brand}"
    rounded: "{rounded.lg}"
    height: "48px"
  button-ghost-danger:
    backgroundColor: "transparent"
    textColor: "{colors.danger-ink}"
    rounded: "{rounded.lg}"
    height: "44px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "52px"
    padding: "12px 14px"
  case-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    height: "64px"
    padding: "10px 16px"
  chip-state-gray:
    backgroundColor: "{colors.state-gray-bg}"
    textColor: "{colors.state-gray-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "26px"
    padding: "0 10px"
  chip-state-blue:
    backgroundColor: "{colors.state-blue-bg}"
    textColor: "{colors.state-blue-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "26px"
  chip-state-orange:
    backgroundColor: "{colors.state-orange-bg}"
    textColor: "{colors.state-orange-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "26px"
  chip-state-green:
    backgroundColor: "{colors.state-green-bg}"
    textColor: "{colors.state-green-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "26px"
  chip-state-green2:
    backgroundColor: "{colors.state-green2-bg}"
    textColor: "{colors.state-green2-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "26px"
  filter-pill:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 14px"
  filter-pill-pressed:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    height: "44px"
  sla-bar:
    backgroundColor: "{colors.sla-off}"
    rounded: "{rounded.sla-seg}"
    width: "76px"
    height: "8px"
  sla-bar-big:
    backgroundColor: "{colors.sla-off}"
    rounded: "{rounded.sla-seg-big}"
    width: "100%"
    height: "14px"
  message-preview:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "12px 14px"
  tab-bar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    height: "52px"
  tab-active-pill:
    backgroundColor: "{colors.brand-soft}"
    textColor: "{colors.brand}"
    rounded: "{rounded.pill}"
    width: "54px"
    height: "30px"
  bottom-sheet:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sheet}"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "16px"
---

# Design System: Reclamos

## Overview

**Creative North Star: "El mostrador en un toque"**

Reclamos es la App de postventa de la familia C-Stock: se usa en el mostrador con el cliente adelante y en el escritorio para atender los casos del día. Hereda de C-Stock la base completa (fondo gris neutro, superficies blancas o grafito en oscuro con borde fino, tinta casi negra, system-ui en pesos altos, cifras tabulares, íconos SVG de trazo 1.8, píldoras y objetivos de 44px, hojas inferiores, botón principal pegajoso de 56px sobre la barra inferior). Quien usa una App entiende la otra.

Lo propio de Reclamos: un solo color, Petróleo Postventa, que no cambia con el contexto (en C-Stock el color es la ubicación; acá es la App). Pinta la banda superior, el borde del buscador, la pestaña activa y el botón principal, y nada más. Encima de esa base vive el lenguaje del caso: chips de estado con colores fijos, la marca de prioridad con bandera, la barra de SLA segmentada por día y la vista previa del mensaje de WhatsApp antes de cambiar un estado.

La densidad es de herramienta: filas de 64px separadas por línea suave, conteos tabulares grandes, lo urgente arriba. Nada de tablero de KPIs, degradés, sombras de color ni franjas laterales.

**Key Characteristics:**
- Un color de App (Petróleo Postventa) en cuatro lugares; el resto es neutro.
- Estados de caso con colores fijos que nunca se confunden con el petróleo.
- La barra de SLA es la firma: un segmento por día del máximo de su estado.
- Modo claro y oscuro completos, con los mismos roles.
- system-ui, pesos 650 a 850, cifras tabulares en todo el cuerpo.
- Objetivos táctiles de 44px o más; íconos SVG trazo 1.8 con `currentColor`.

## Colors

Neutros fríos heredados de C-Stock, un petróleo propio de la App y una paleta de estados de caso fija.

### Primary
- **Petróleo Postventa** (brand; brand-dark en oscuro): banda superior, borde del buscador, pestaña activa, botón principal, cursor, selección y anillo de foco. En oscuro sube a un petróleo claro con texto casi negro encima (on-brand-dark) para mantener contraste.
- **Petróleo hundido** (brand-hover): hover del botón principal en dispositivos con puntero.
- **Petróleo suave** (brand-soft): solo la píldora detrás del ícono de la pestaña activa.

### Secondary (estados de caso)
Cada estado tiene fondo, tinta y borde propios; el chip usa los tres.
- **Gris Pendiente** (state-gray-*): Pendiente, Finalizado, Histórico.
- **Azul En gestión** (state-blue-*): Registrado, Recibido.
- **Naranja Servicio técnico** (state-orange-*): Solicitar técnico, Técnico asignado, Enviado e Ingreso a servicio técnico.
- **Verde Listo** (state-green-*): Producto llegó a sucursal, Cambio autorizado.
- **Verde Resuelto** (state-green2-*): Caso resuelto; un verde más saturado que el de "listo" para marcar el cierre.
- **Rojo Vencido** (danger, danger-ink, red-*): vencido por SLA o seguimiento, prioridad Urgente, conteo caliente de "Para atender hoy", errores y acciones destructivas.
- **Ámbar Aviso** (amber-*): último día de SLA, seguimiento hoy, prioridad Alta, producto no encontrado, avisos de sistema y offline.

### Tertiary (SLA)
- **Medidor** (sla-off / sla-ok / sla-warn / sla-bad): segmento vacío, días usados en curso (gris pizarra, no verde: estar dentro del plazo no es un logro), último día (ámbar) y vencido (rojo).

### Neutral
Heredados de C-Stock sin cambios: **Gris Pasillo** (bg), **Superficie 1-3** (surface, surface-2, surface-3), **Línea**, **Línea suave** y **Borde de tarjeta** (line, line-soft, card-border), **Tinta**, **Tinta 2** y **Apagado** (ink, ink-2, muted).

### Named Rules
**La Regla del Petróleo en Cuatro Lugares.** Petróleo Postventa aparece en la banda, el borde del buscador, la pestaña activa y el botón principal (más foco, cursor y selección). Ningún otro elemento lo usa; la barra de avance del alta y la píldora de filtro activa van en tinta.

**La Regla de Estados Fijos.** Cada estado de caso tiene un tono y no se reasigna entre pantallas. El petróleo nunca marca un estado y ningún color de estado pinta la App.

**La Regla del Rojo Merecido.** El rojo significa vencido, urgente o destructivo. Un caso dentro del plazo no lleva rojo ni verde en el medidor.

## Typography

**Display Font:** system-ui (con -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif)
**Body Font:** la misma pila system-ui

**Character:** Una sola familia nativa, heredada de C-Stock, que gana jerarquía por peso y tamaño. `font-variant-numeric: tabular-nums` se aplica en el `body` y en todos los controles, así que cada N° de caso, conteo y fecha sale tabular sin pedirlo.

### Hierarchy
- **Display** (800, 30px, 1.1, -0.03em): título del login.
- **Count** (850, 28px, 1, -0.02em): conteo junto a "Para atender hoy"; en rojo cuando hay casos por atender.
- **Headline** (800, 24px, 1.15): nombre del cliente en la cabecera de la ficha.
- **Band title** (750, 20px, 1.2): "Reclamos" en la banda, título de cada paso del alta y de la tarjeta de "Yo".
- **Search input** (600, 18px): texto del buscador; placeholder a 400 en muted.
- **Title** (800, 16px, 1.25): encabezados de sección, barra de la ficha, títulos de hojas.
- **Row name** (750, 16px, 1.25): nombre del cliente en filas y opciones de hojas.
- **Body** (400, 15px, 1.45): texto corriente, datos de la ficha y vista previa del WhatsApp.
- **Meta** (400, 13px): N° de caso en fila, motivo, bitácora, ayudas.
- **Label** (700, 12px): chips de estado, prioridad, seguimiento, etiqueta del SLA; pestañas a 650 (750 activa). Nunca menos de 12px.

### Named Rules
**La Regla de los Números Parejos.** Heredada: toda cifra es tabular, y acá está fijada en el `body`, no elemento por elemento.

## Layout

Una columna móvil. La banda petróleo ocupa todo el ancho y contiene título, subtítulo de usuario y sincronización, y el buscador de 58px; cierra con esquinas inferiores de 22px. Debajo, secciones "Para atender hoy" y "En curso" con encabezado de 16px y conteo grande, y listas a todo el ancho (no tarjetas) con filas de 64px separadas por line-soft. El botón principal "Nuevo reclamo" es pegajoso a `calc(52px de barra + safe-area + 10px)` del borde inferior, con ancho máximo de 560px; la lista reserva espacio abajo para no quedar tapada.

La ficha entra deslizando desde la derecha a pantalla completa, con barra superior translúcida (fondo al 94% y desenfoque de 14px) y contenido centrado a 720px. El alta de 3 pasos es una pantalla completa con barra de paso arriba, cuerpo de 600px y pie fijo con "Volver" (1fr) y "Seguir" (2fr).

Desde 900px: lista fija de 420px a la izquierda y ficha a la derecha; el alta se abre sobre la columna de la ficha. Desde 720px las hojas inferiores pasan a diálogo centrado.

Ritmo de espaciado corto: 6, 8, 10, 12, 14 y 16px; las secciones abren con 20px arriba.

## Elevation & Depth

Casi plano, igual que C-Stock: la profundidad la dan los tonos de superficie y el borde fino, y en modo oscuro las sombras de reposo y del botón desaparecen.

### Shadow Vocabulary
- **Reposo** (`box-shadow: 0 1px 2px rgba(15, 23, 42, 0.05)`): cabecera de la ficha y tarjeta de "Yo". En oscuro, `none`.
- **Botón principal** (`box-shadow: 0 6px 16px rgba(15, 23, 42, 0.18)`): solo el botón pegajoso, para separarlo del contenido que pasa por debajo. En oscuro, `none`.
- **Capa superpuesta** (`box-shadow: 0 16px 40px rgba(15, 23, 42, 0.18)`; oscuro `0 18px 44px rgba(0, 0, 0, 0.5)`): hojas inferiores y avisos, sobre un fondo `rgba(6, 12, 20, 0.5)`.

### Named Rules
**La Regla Sin Color en la Sombra.** Heredada: sombras de tinta neutra, nunca petróleo; la banda no lleva sombra ni degradé.

## Shapes

Esquinas heredadas: 14px para botones, buscador, tarjetas y avisos; 12px para campos, cajas de aviso, vista previa del mensaje y botones de ícono; 18px para hojas; 22px para el cierre inferior de la banda; píldora para chips, filtros e indicador de pestaña. Propias de Reclamos: los segmentos de la barra de SLA son casi rectos (2px en fila, 3px en la ficha) para que se lean como días contados y no como píldoras. Bordes de 1px; 1.5px en buscador, botones fantasma y la opción elegida del selector de prioridad. Los estados se marcan con borde completo tenue, nunca con franja lateral.

## Components

### Banda y buscador
Banda petróleo continua, título 20px/750 en blanco, subtítulo 13px al 92% de opacidad, botón de actualizar de 44px en cápsula `rgba(0,0,0,0.2)`. El buscador vive dentro de la banda: 58px, superficie, borde 1.5px petróleo, texto 18px/600, lupa a la izquierda y botón limpiar de 44px a la derecha. Al foco, anillo blanco de 4px al 40% (sobre petróleo, un anillo petróleo no se vería). Dentro de la banda el contorno de foco pasa a on-brand.

### Botones
- **Shape:** 14px, peso 750, 16px, alto mínimo 48px.
- **Primary:** petróleo con texto on-brand; hover en brand-hover. **Big** de 56px/17px para el botón pegajoso y el login.
- **Secondary:** surface-3 con tinta. **Outline:** superficie con borde line. **Danger:** rojo sólido. **Ghost danger:** transparente, borde line, texto danger-ink, 44px.
- **Disabled:** surface-3 con texto muted, sin borde.

### Fila de caso
Grilla de dos columnas, 64px mínimo: a la izquierda N° de caso (13px muted), nombre (16px/750, una línea) y una fila de chips (estado, prioridad, Histórico, seguimiento) más el motivo; a la derecha la barra de SLA y su etiqueta. Hover y seleccionada en surface-2 / surface-3.

### Chips de estado
Píldoras de 26px, 12px/700, con fondo, tinta y borde del tono del estado (gris, azul, naranja, verde, verde resuelto). El mapeo estado-tono es fijo y vive en un solo lugar del código.

### Marca de prioridad
Sin chip: ícono SVG de bandera de 14px más la palabra, 12px/700. **Urgente** en danger-ink, **Alta** en amber-ink, **Normal** no se marca. La misma bandera aparece en la bitácora. En el alta, la prioridad es un selector de tres segmentos de 48px (Normal gris, Alta ámbar, Urgente rojo); el elegido lleva fondo del tono, borde 1.5px de su tinta y tilde SVG.

### Marca de seguimiento
Mismo formato que la prioridad con ícono de calendario: "seguimiento hoy" en ámbar, "seguimiento vencido" en rojo. Va aparte del SLA.

### Barra de SLA (componente firma)
Un segmento por día del máximo de su estado, separados 2px, 76px de ancho y 8px de alto en la fila; en la ficha ocupa todo el ancho con segmentos de 14px y 3px de separación, debajo del nombre del cliente con un texto de 14px/700. Días usados en sla-ok, último día en sla-warn, vencido en sla-bad; los vacíos en sla-off. La etiqueta (12px/700) toma ámbar o rojo con el nivel. El medidor es decorativo para lectores de pantalla (`aria-hidden`); la etiqueta lleva la información.

### Vista previa del WhatsApp
Segundo paso de la hoja "Cambiar estado": antes de confirmar se muestra el mensaje exacto que recibirá el cliente en una caja surface-2 con borde line, 12px de radio, texto 15px/1.45 respetando saltos de línea, alto máximo 40vh con scroll y foco por teclado. Debajo, "Volver" (outline) y "Cambiar y avisar" (primary, 1.7fr). Sin mensaje o sin conexión, la caja se reemplaza por una línea que lo explica y el botón pasa a "Cambiar estado".

### Campos
52px, borde 1px line, 12px de radio, texto 16px; foco con borde petróleo y anillo de 3px petróleo al 18% (28% en oscuro). Error con borde rojo y mensaje 13px/600 con ícono. Selects con chevron SVG propio.

### Avisos y cajas
Cajas de 12px de radio con borde completo tenue: verde (producto encontrado, éxito), ámbar (aviso, offline, producto no encontrado), rojo (alerta). Los avisos flotantes van sobre el botón principal, 14px de radio, sombra de capa, con acción opcional y cerrar de 44px.

### Navegación inferior
Tres pestañas (Hoy · Mis casos · Yo), superficie al 94% con desenfoque de 14px y borde superior card-border. Ícono SVG trazo 1.8 sobre etiqueta 12px/650 en muted; la activa en petróleo 750 con píldora de 54×30px en brand-soft.

### Hojas inferiores
Diálogo nativo que sube desde abajo (0.24s, `cubic-bezier(.16,1,.3,1)`), ancho máximo 560px, esquinas superiores de 18px, cabecera con título 16px/800 y cerrar de 44px. Opciones de 56px separadas por line-soft. Se usan para elegir estado y para la vista previa del mensaje.

### Filtros (Mis casos)
Píldoras de 44px con borde line; la presionada en tinta con texto superficie, no en petróleo.

## Do's and Don'ts

### Do:
- **Do** usar Petróleo Postventa solo en banda, borde del buscador, pestaña activa y botón principal (más foco, cursor y selección).
- **Do** pintar cada estado de caso con su tono fijo: gris pendiente, azul en gestión, naranja servicio técnico, verde listo, verde resuelto.
- **Do** mostrar el SLA de cada caso abierto con la barra segmentada por día, ámbar el último día y rojo vencido.
- **Do** marcar prioridad con la bandera SVG y la palabra; Normal no se marca.
- **Do** mostrar el mensaje exacto del WhatsApp antes de confirmar un cambio de estado.
- **Do** mantener objetivos táctiles de 44px o más y el botón principal pegajoso de 56px.
- **Do** definir cada color nuevo en claro y en oscuro.

### Don't:
- **Don't** volver al tablero de KPIs ni a la lista plana por fecha.
- **Don't** usar petróleo para un estado ni un color de estado para la App.
- **Don't** pintar de verde un caso solo por estar dentro del plazo; el medidor en curso va en gris pizarra.
- **Don't** usar degradés, sombras de color ni franjas laterales.
- **Don't** usar glifos de texto o emoji como íconos.
- **Don't** bajar de 12px en ningún texto.
