# Photoshop Asset Guide

Keep layered PSD files separately and export website artwork in sRGB. The supplied web-ready mockups are stored in `assets/products/catalog/`.

## Product artwork

- **Preferred canvas for new work:** 1600 × 2000 px (4:5)
- **Format:** transparent PNG for cutout mockups, or high-quality WebP for complete rectangular artwork
- **Composition:** center the garment or object and leave a comfortable safe area around it
- **Background:** transparent cutouts are placed on the storefront's warm neutral card automatically
- **Text:** avoid essential product names or prices inside the image; the webpage supplies accessible text underneath
- **File size target:** below 700 KB when quality allows

To replace an existing mockup, overwrite its matching file in `assets/products/catalog/` without changing the filename. To add a new product, export its image there, create a `catalogItem(...)` entry near the top of `js/app.js`, and add that entry to the appropriate collection/category array. A single catalog entry may be reused in multiple views.

All current merchandise rooms are populated from the supplied shared catalog. When adding a new room or product, use real artwork and product details, then reference the same `catalogItem(...)` entry from every accurate collection where it belongs.

## Optional collection icons

Create twelve transparent 600 × 600 px PNG files using the names in `assets/icons/README.md`. Keep each design inside a centered 500 × 500 px safe area and use consistent visual weight across the set.

## Optional clock artwork

### Clock face

- `assets/clock/clock-face.webp`
- 2400 × 2400 px
- exact center at x 1200 / y 1200
- exclude hands, buttons, center cap, and shadows outside the canvas

### Cursor hand

- `assets/clock/selector-hand.png`
- 240 × 1400 px, transparent
- point straight upward
- pivot at x 120 / y 1280

### Arizona hour hand

- `assets/clock/arizona-hour-hand.png`
- 300 × 1000 px, transparent
- point straight upward
- pivot at x 150 / y 900
- make this hand visibly shorter and heavier than the cursor hand

### Center cap

- `assets/clock/center-cap.png`
- 400 × 400 px, transparent
- centered exactly at x 200 / y 200

## Optional branding

- `assets/branding/hotel-clock-wordmark.png`
- 1800 × 600 px, transparent
- at least 80 px of clear space on each edge

## Optional background

- `assets/backgrounds/lobby-background.webp`
- 2560 × 1600 px
- no baked-in clock, navigation, or essential text

## Process documentation

Save screenshots or photos in `assets/process/`:

- `01-original-version.webp`
- `02-simplification-test.webp`
- `03-product-art-test.webp`

Recommended size: 1600 × 1000 px. Show meaningfully different stages and explain what changed after each test.

