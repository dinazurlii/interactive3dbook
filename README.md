#interactive 3D book

A minimal, 3D book that runs in the browser. Open the cover, turn
the pages, and rotate or zoom the book directly on the canvas. No account,
backend, or admin panel is needed.

Live demo: <!-- https://ohvenus.vercel.app/ -->

## Try it locally

You need Node.js and npm.

```bash
npm install
npm run start
```

Open [http://localhost:4173](http://localhost:4173). The page must be served
over HTTP; opening `index.html` directly does not load its ES modules.

To create the static deployment files:

```bash
npm run build
```

The output is written to `dist/`.

## Controls

- Click or tap the book cover to open it.
- Click or tap the right or left page to turn forward or backward.
- Drag to rotate the book.
- Scroll or pinch to zoom.

## Project files

```text
index.html                 3D book scene and interaction
assets/ui/cover_book.png   cover artwork
assets/ui/book_title.png   cover title artwork
open-book-9d546e.glb       optional downloadable 3D model
scripts/build.mjs          static deployment build
```

## Credits and licenses

- Project code and original artwork: [MIT License](LICENSE), © 2026 Dina Zurli.
- `open-book-9d546e.glb`: Open Book by [Polyfork](https://polyfork.dev/asset/open-book-9d546e),
  licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  The model is included as an optional download and is not required by the web app.
  The web book's cover, pages, and page-turn animation have been redesigned.
- [Three.js](https://threejs.org/) is used under its MIT License.

The MIT license applies only to original project materials. Third-party files
retain their own licenses. The Polyfork `.mjs` source file is intentionally not
included because its separate license does not allow redistribution. Do not
redistribute Polyfork source files under this repository's MIT license.
