import { cp, mkdir, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = join(root, 'dist');

await rm(output, { recursive: true, force: true });
await mkdir(join(output, 'node_modules/three/build'), { recursive: true });
await mkdir(join(output, 'node_modules/three/examples/jsm/controls'), { recursive: true });
await mkdir(join(output, 'assets/ui'), { recursive: true });

const files = [
  ['index.html', 'index.html'],
  ['node_modules/three/build/three.module.js', 'node_modules/three/build/three.module.js'],
  ['node_modules/three/build/three.core.js', 'node_modules/three/build/three.core.js'],
  [
    'node_modules/three/examples/jsm/controls/OrbitControls.js',
    'node_modules/three/examples/jsm/controls/OrbitControls.js',
  ],
  ['node_modules/three/LICENSE', 'node_modules/three/LICENSE'],
  ['assets/ui/cover_book.png', 'assets/ui/cover_book.png'],
  ['assets/ui/book_title.png', 'assets/ui/book_title.png'],
  ['assets/ui/title_picture.png', 'assets/ui/title_picture.png'],
];

await Promise.all(files.map(([source, destination]) => {
  const destinationPath = join(output, destination);
  return mkdir(dirname(destinationPath), { recursive: true })
    .then(() => cp(join(root, source), destinationPath));
}));
console.log('Static Vercel build created in dist/.');
