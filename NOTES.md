# Fashion store landing page: paused

Paused at the user's request. No page code yet, no Vercel deployment.

## State
- Done: photo selection, hero cut-out (checked at 100%: clean hair and coat edges, no halo),
  typeface choice, photo mastering script. Dependencies installed (vite, gsap, lenis, sharp, Anybody).
- Not started: config file, HTML/CSS/JS, responsive AVIF/WebP build, screenshots, deploy.

## Chosen photos (see CREDITS.md)
- Hero: 34578763 (full-length walking trench). `assets/hero-cutout.webp`, 1940x4114 with alpha.
- Second portrait: 16832529 (black coat on white, 3888px wide).
- Collection: 27051909, 20087351, 20868085, 26100318 (2362px), 20496636 (2000px), 12324552 (1825px).
  The last three are below 3840px, so never use them full-width.

## Design decisions
- Pure black and white. One family: Anybody (900, font-stretch ~62% for display; normal for text).
- Placeholder brand "ODRA"; second hero word "COAT" (both to live in one config file).
- Hero: black, giant white wordmark, model in front. Sticky section; on scroll ODRA slides left
  behind the static model and COAT follows. Portrait phones: stack halves (OD/RA) and slide the
  two rows in opposite directions (needs testing).
- Then: large category strip (links into the list), second portrait with big type, staggered
  collection of varied sizes, typographic price list, visit/store details.
- Unknowns stay as marked placeholders: "Price", "Phone number", "Street address", "Opening hours".
  Garment names are generic samples and should be labelled as such.

## Next steps
1. Config file, then build-time HTML rendering (Vite plugin) from it.
2. Image build with sharp: AVIF/WebP at several widths, never upscaled.
3. Hero and scroll motion (Lenis + GSAP ScrollTrigger, reduced motion respected); first preview
   to coordinator session_01NohRjWKW2iDrLstWBcZfCT.
4. Other sections, screenshots at 3840x2160 and 390x844, two improvement rounds, final preview.

## Rebuilding assets
Download originals to `<work>/orig/<ID>.jpg` from
`https://images.pexels.com/photos/ID/pexels-photo-ID.jpeg` (not committed).
`scripts/cutout.py`, `composite.py`, `master.py` contain scratch paths to adjust.
The cut-out used rembg's birefnet-portrait model (ONNX memory arena disabled, or it runs out of RAM).
