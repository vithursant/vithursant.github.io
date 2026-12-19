// Post images: lazy-load, add intrinsic sizes (no layout shift) and serve the
// WebP copy produced by scripts/optimize-images.mjs when one exists.
import fs from 'node:fs';
import path from 'node:path';

const PUBLIC = path.resolve('public');
let manifest = null;
function sizes() {
  if (manifest) return manifest;
  try {
    manifest = JSON.parse(fs.readFileSync(path.join(PUBLIC, 'images', 'manifest.json'), 'utf8'));
  } catch {
    manifest = {};
  }
  return manifest;
}

function walk(node, parent, fn) {
  if (node.type === 'element') fn(node, parent);
  for (const child of node.children || []) walk(child, node, fn);
}

export default function rehypeFigures() {
  return (tree) => {
    walk(tree, null, (node, parent) => {
      if (node.tagName !== 'img' || !parent) return;
      const src = String(node.properties.src || '');
      node.properties.loading = 'lazy';
      node.properties.decoding = 'async';
      const info = sizes()[src];
      if (!info) return;
      node.properties.width = info.width;
      node.properties.height = info.height;
      if (info.webp && parent.tagName !== 'picture') {
        const img = { ...node };
        node.tagName = 'picture';
        node.properties = {};
        node.children = [
          { type: 'element', tagName: 'source', properties: { srcset: info.webp, type: 'image/webp' }, children: [] },
          img,
        ];
      }
    });
  };
}
