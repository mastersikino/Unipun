import fs from 'fs';
import https from 'https';

const urls = [
'https://uniphq.org/wp-content/uploads/2025/04/WhatsApp-Image-2025-04-11-at-5.37.33-PM-1024x724.jpeg',
'https://uniphq.org/wp-content/uploads/2025/04/WhatsApp-Image-2025-04-11-at-5.37.34-PM-740x1024.jpeg',
'https://uniphq.org/wp-content/uploads/2025/04/WhatsApp-Image-2025-04-11-at-5.37.35-PM-1-740x1024.jpeg',
'https://uniphq.org/wp-content/uploads/2025/04/WhatsApp-Image-2025-04-11-at-5.37.35-PM-740x1024.jpeg',
'https://uniphq.org/wp-content/uploads/2025/04/WhatsApp-Image-2025-04-11-at-5.37.36-PM-1-740x1024.jpeg',
'https://uniphq.org/wp-content/uploads/2025/04/WhatsApp-Image-2025-04-11-at-5.37.36-PM-740x1024.jpeg',
'https://uniphq.org/wp-content/uploads/2025/04/WhatsApp-Image-2025-04-11-at-5.37.43-PM-740x1024.jpeg',
'https://uniphq.org/wp-content/uploads/2025/04/WhatsApp-Image-2025-04-11-at-5.37.49-PM-1-740x1024.jpeg',
'https://uniphq.org/wp-content/uploads/2025/04/WhatsApp-Image-2025-04-11-at-5.37.49-PM-740x1024.jpeg',
'https://uniphq.org/wp-content/uploads/2025/04/WhatsApp-Image-2025-04-11-at-5.37.50-PM-1-740x1024.jpeg',
'https://uniphq.org/wp-content/uploads/2025/04/WhatsApp-Image-2025-04-11-at-5.37.50-PM-740x1024.jpeg',
'https://uniphq.org/wp-content/uploads/2025/04/WhatsApp-Image-2025-04-11-at-5.37.51-PM-1-740x1024.jpeg'
];

fs.mkdirSync('public/img/partners', { recursive: true });

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => { file.close(); resolve(); });
    }).on('error', reject);
  });
}

async function run() {
  for(let i=0; i<urls.length; i++) {
    await downloadFile(urls[i], `public/img/partners/partner-${i+1}.jpg`);
  }
  console.log('done');
}
run();
