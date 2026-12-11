# Íconos

`icon-source.svg` es el original: fondo petróleo `#0e6f7a`, un ticket con tilde en trazo blanco, sin texto.

Los PNG se generan con `make-icons.js` (Node, sin dependencias). Python con PIL no estaba instalado, así que el script dibuja las mismas formas del SVG con distancias firmadas y suavizado 4x4:

```
cd icons
node make-icons.js
```

Salida:

| Archivo | Tamaño | Notas |
|---|---|---|
| `icon-192.png`, `icon-512.png` | 192, 512 | Propósito `any`, esquinas redondeadas |
| `icon-maskable-512.png` | 512 | Sin esquinas; el dibujo ocupa el 70% central (zona segura) |
| `apple-touch-icon.png` | 180 | Sin esquinas (iOS las redondea) |
| `favicon-32.png` | 32 | Esquinas redondeadas |

Si se cambia el dibujo, editar a la vez `icon-source.svg` y las formas en `sample()` de `make-icons.js`, y volver a correrlo.
