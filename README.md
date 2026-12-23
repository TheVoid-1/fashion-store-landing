# Fashion store landing page

A black-and-white, poster-style page for a clothing shop. Static output, built with Vite.
The brand name **ODRA** is a placeholder.

## Build

Needs Node 20.19 or newer.

```sh
npm ci
npm run build     # output in dist/
npm run preview   # serve dist/ locally
npm run dev       # development server
```

Hosting settings (Vercel "Vite" preset): build command `npm run build`, output directory `dist`.

## Changing the shop's details

All shop details are in one file, **`src/shop-details.js`**: brand name, hero words, address, hours, phone, categories, products, prices
and photo captions. Unknown facts are written as `PLACEHOLDER('…')` and show with a dashed underline;
replace them with plain strings.

## Photos

Served files in `public/img/` are committed, so building needs no originals. To regenerate them,
download the originals listed in `CREDITS.md` to `<work>/orig/<id>.jpg`, then:

```sh
pip install rembg pymatting scipy pillow numpy onnxruntime
python3 scripts/master.py <work>      # black-and-white masters
python3 scripts/cutout.py <work>      # hero matte (rembg birefnet-portrait model)
python3 scripts/composite.py <work>   # hero cut-out
npm run images -- <work>/master       # responsive AVIF and WebP, never upscaled
```

See `CREDITS.md` for sources and licences.
