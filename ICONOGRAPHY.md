# Iconography — Vision Financiera Mx

## Sistema base
**Lucide Icons** vía CDN. Stroke 1.5px, sin relleno, color heredado de `currentColor`.
Cargar con:
```html
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"></script>
```
Y luego:
```html
<i data-lucide="shield-check"></i>
<script>lucide.createIcons();</script>
```

Coherente con la estética editorial: trazos finos, sin sombras, sin colorido innecesario.

## Tamaños
- **Inline en texto**: 16px (alineado con cap-height de Manrope 17px).
- **Botones**: 18px.
- **Tarjetas de producto**: 24px.
- **Iconos de pilares**: 28px en oro, alineados a baseline.

## Mapeo de íconos por uso

| Concepto | Lucide |
|---|---|
| Seguro de Vida | `shield` |
| Gastos Médicos Mayores | `heart-pulse` |
| Plan de Retiro | `landmark` |
| Inversión patrimonial | `trending-up` |
| Modalidad 40 | `file-signature` |
| AFORE | `piggy-bank` |
| Agendar | `calendar-check` |
| Llamar | `phone` |
| Email | `mail` |
| Ubicación | `map-pin` |
| Pilar (genérico) | número en gold + label |

## Excepciones de marca

### Logo
`assets/logo.svg` — monograma "VF" sobre un escudo editorial estilizado.
Variantes:
- `assets/logo.svg` — color completo (olive + gold)
- `assets/logo-ink.svg` — monocromo tinta
- `assets/logo-bone.svg` — monocromo bone (sobre fondo oscuro)

### WhatsApp
Botón flotante usa el ícono oficial de WhatsApp en su verde de marca (#25D366).
- **No se redibuja.** Se usa `assets/whatsapp.svg` con el glifo oficial.
- **No se aplica `currentColor`** — siempre verde brand sobre círculo blanco, o blanco sobre círculo verde (variante elegida: blanco sobre verde para máxima reconocibilidad).

## Emoji
**No** en el sitio. **Sí** aceptable en mensajes salientes de WhatsApp (un emoji por mensaje, máximo).

## Unicode como íconos
Solo separadores tipográficos:
- `·` (middle dot) para listas inline (`Cursos · Empresas · Blog`)
- `•` (bullet) en listas verticales editoriales con tracking amplio

Flechas, checks, estrellas — **siempre SVG**, nunca Unicode.

## Pilares — tratamiento especial
Los 7 pilares **no llevan ícono**. Llevan **número en gold** + nombre del pilar en serif display. La sobriedad es el punto.

```
01  Justicia
02  Juicio
03  Equidad
04  Sabiduría
05  Prudencia
06  Inteligencia
07  Amor
```
