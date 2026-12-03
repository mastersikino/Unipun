import fs from 'fs';
import https from 'https';

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode !== 200) {
        reject(new Error(`Failed to get '${url}' (${res.statusCode})`));
        return;
      }
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
      file.on('error', (err) => {
        fs.unlink(dest, () => {});
        reject(err);
      });
    }).on('error', reject);
  });
}

async function run() {
  await downloadFile('https://www.lifeprotection-vie.com/canadaIndiansDance.jpg', 'public/canadaIndiansDance.jpg').catch(console.error);
  // Causes 2 is probably standard
  fs.mkdirSync('public/img/causes', { recursive: true });
  await downloadFile('https://www.lifeprotection-vie.com/img/causes/2.png', 'public/img/causes/2.png').catch(console.error);
  await downloadFile('https://www.lifeprotection-vie.com/shipSink.jpg', 'public/shipSink.jpg').catch(console.error);
  console.log('Downloaded');
}
run();
