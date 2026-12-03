# Product artwork

The 18 supplied transparent PNG mockups live in `catalog/`. `js/app.js` treats that folder as a shared catalog, so one product can appear in multiple accurate product, brand, and colorway edits without copying the image or creating a second wishlist identity.

Current catalog coverage:

- Hotel Halloween Drop and All Products: all 18 supplied products
- Shirts and Hoodies: product-type views
- Pumpkinville, Collegiate Pumpkin, and Baalmart: brand-family views
- Monochrome and Black Market: colorway edits
- Featured: a focused six-product selection

To replace an existing mockup, keep its filename and overwrite the matching file in `catalog/`. To add a new product, export its artwork into `catalog/`, add one `catalogItem(...)` entry in `js/app.js`, then include that entry in the appropriate product array. See `../../docs/ASSET-GUIDE.md` for Photoshop export guidance.

