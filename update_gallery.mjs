import fs from 'fs';
import { createHash } from 'crypto';

const patterns = [
  /^image\d+\.(jpeg|jpg|png)$/i,
  /^pub-\d+\.JPG$/i,
  /^publication\d+\.jpg$/i
];

let files = [];
let pubRoot = fs.readdirSync('public');

for (let f of pubRoot) {
  if (patterns.some(p => p.test(f))) {
    files.push('public/' + f);
  }
}

try {
  let pubDir = fs.readdirSync('public/publications');
  for (let f of pubDir) {
    if (patterns.some(p => p.test(f))) {
      files.push('public/publications/' + f);
    }
  }
} catch (e) {
  // Directory might not exist
}

let seen = new Set();
let gallery = [];
let id = 1;

for (let file of files) {
  try {
    let buf = fs.readFileSync(file);
    // basic sanity check for image (must not start with text replacement char)
    let header = buf.subarray(0, 4);
    if (header[0] === 0xef && header[1] === 0xbf && header[2] === 0xbd) {
      console.warn(`Skipping corrupted file: ${file}`);
      continue;
    }
    
    let hash = createHash('md5').update(buf).digest('hex');
    if (!seen.has(hash)) {
      seen.add(hash);
      let src = file.replace('public', '');
      gallery.push(`  { id: ${id++}, src: '${src}', alt: 'Gallery Image ${id - 1}' },`);
    }
  } catch (e) {
    console.warn(`Error reading ${file}`);
  }
}

let content = fs.readFileSync('src/pages/Publication.tsx', 'utf-8');
let newContent = content.replace(/const galleryImages = \[[\s\S]*?\];/, 'const galleryImages = [\n' + gallery.join('\n') + '\n];');
fs.writeFileSync('src/pages/Publication.tsx', newContent);
console.log(`Gallery updated with ${gallery.length} images.`);
