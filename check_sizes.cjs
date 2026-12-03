const fs = require('fs');
['1', '2', '3', '4'].forEach(i => {
  try {
    console.log('event' + i + '.jpg:', fs.statSync('public/event' + i + '.jpg').size);
    console.log('pub-' + i + '.JPG:', fs.statSync('public/pub-' + i + '.JPG').size);
  } catch(e) {}
});
