import https from 'https';

const url = 'https://uniphq.org/unipun-other-members-and-volunteers/';

https.get(url, (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    let urls = data.match(/https:\/\/uniphq\.org\/wp-content\/uploads\/[^"'\s]+\.(?:jpg|png|jpeg)/gi);
    if (urls) {
      const uniqueUrls = [...new Set(urls)];
      // Filter out thumbnails (e.g. -1024x724.jpeg, -150x150.png, etc)
      let fullUrls = uniqueUrls.filter(u => !/-\d+x\d+\.(jpg|png|jpeg)$/i.test(u) && u.includes('WhatsApp-Image'));
      console.log(JSON.stringify(fullUrls, null, 2));
    } else {
      console.log('No URLs found');
    }
  });
}).on('error', (err) => {
  console.error('Error: ', err.message);
});
