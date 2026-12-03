import fs from 'fs';
fetch('https://www.lifeprotection-vie.com/NewsUpdates.html')
  .then(res => res.text())
  .then(html => fs.writeFileSync('temp.html', html))
  .catch(e => console.error(e));
