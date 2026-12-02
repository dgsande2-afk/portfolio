# Product artwork

The 18 supplied transparent PNG mockups live in `catalog/`. `js/app.js` treats that folder as a shared catalog, so one product can appear in both the Hotel Halloween collection and its Shirts, Hoodies, or Hats department without copying the image.

Current catalog coverage:

- Hotel Halloween Drop: all 18 supplied products
- Shirts: 11 supplied tees
- Hoodies: 6 supplied hoodies
- Hats: the supplied Baalmart hat
- Pants, Shorts, Accessories, New Drops, Black Market, and Misc: intentional coming-soon cards until real products arrive

To replace an existing mockup, keep its filename and overwrite the matching file in `catalog/`. To add a new product, export its artwork into `catalog/`, add one `catalogItem(...)` entry in `js/app.js`, then include that entry in the appropriate product array. See `../../docs/ASSET-GUIDE.md` for Photoshop export guidance.

