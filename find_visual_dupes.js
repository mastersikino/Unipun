import Jimp from "jimp";
import fs from "fs";

async function run() {
  const files = fs.readdirSync('public').filter(f => f.endsWith('.JPG') || f.endsWith('.jpg') || f.endsWith('.png'));
  const hashes = [];
  
  for (const f of files) {
    try {
      const img = await Jimp.read('public/' + f);
      const hash = img.hash();
      hashes.push({ file: f, hash });
    } catch(e) {}
  }
  
  for (let i = 0; i < hashes.length; i++) {
    for (let j = i + 1; j < hashes.length; j++) {
      const dist = Jimp.distance(hashes[i].img, hashes[j].img); // wait Jimp.distance takes image objects.
      // Jimp has a pHash distance? No, Jimp.compareHashes(h1, h2)
      const diff = Jimp.compareHashes(hashes[i].hash, hashes[j].hash);
      if (diff < 0.1) {
        console.log(hashes[i].file + ' is similar to ' + hashes[j].file + ' (diff: ' + diff + ')');
      }
    }
  }
}
run();
