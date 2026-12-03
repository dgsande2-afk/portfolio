# Hotel Clock — simplified clock storefront

This is the complete, self-contained Hotel Clock project. It does not replace or depend on your portfolio's existing CSS or JavaScript.

## Add it to the repository

1. Drag the entire `hotel-clock` folder into `portfolio-main`, next to the existing root `index.html`.
2. Commit and push the new folder.
3. Open `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/hotel-clock/`.

To link it from the portfolio homepage, add this one line inside the existing project navigation:

```html
<a href="hotel-clock/index.html">Hotel Clock — Final Project</a>
```

## What the two hands do

- The **short red hand** shows the actual hour in Arizona using the `America/Phoenix` timezone. It moves gradually between hour marks as the minutes pass.
- The **long gold hand** follows the visitor's pointer and aims toward the clickable departments.

Twelve collection doors sit at the half-hour positions so every hour number remains visible. Check-In opens the local account/wishlist prototype; Archive opens the Instagram room.

## Easy edits

The `destinations` list at the top of `js/app.js` contains every:

- active hour;
- department name and description;
- product name;
- price;
- image path;
- department color.

The rest of the JavaScript can remain unchanged.

## Check-In prototype

`account/index.html` creates a local demo profile and shows wishlisted products, an honest empty-order state, and concept discounts. It intentionally stores no passwords or payment information. Real authentication and order tracking require a commerce backend.

## Instagram Archive

The Archive room links to `@hotelclock.us` and accepts individual public Instagram post URLs through the `instagramPostUrls` list in `js/app.js`. See `docs/INSTAGRAM-FEED.md` for the secure options for an automatically updating feed. Never place a Meta access token in public GitHub code.

## Product images

The 18 supplied product mockups are integrated in `assets/products/catalog/` and reused across product-type, brand-family, colorway, featured, Black Market, and full-catalog views. Every merchandise door is populated with real supplied artwork; repeated appearances reference the same catalog records and wishlist IDs. Existing art can be replaced in place, and new products are added to the shared catalog in `js/app.js`. See `docs/ASSET-GUIDE.md` for the exact workflow.

## Folder map

```text
hotel-clock/
├── index.html
├── README.md
├── account/index.html
├── css/
│   ├── styles.css
│   └── account.css
├── js/
│   ├── app.js
│   └── account.js
├── notes/index.html
├── docs/
│   ├── ASSET-GUIDE.md
│   └── INSTAGRAM-FEED.md
└── assets/
    ├── backgrounds/
    ├── branding/
    ├── clock/
    ├── icons/
    ├── process/
    └── products/
        ├── catalog/ (18 supplied PNG mockups)
        ├── hotel-halloween/
        ├── shirts/
        ├── pants/
        ├── hoodies/
        ├── shorts/
        ├── hats/
        ├── accessories/
        ├── new-drops/
        ├── black-market/
        └── misc/
```

The main screen stays deliberately minimal. Concept, revision, reflection, and responsible AI documentation live on the separate `notes/` page for the course rubric.


