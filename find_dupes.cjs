const fs = require('fs');
const files = fs.readdirSync('public').filter(f => f.endsWith('.JPG') || f.endsWith('.jpg') || f.endsWith('.png'));
const sizes = {};
files.forEach(f => {
  const size = fs.statSync('public/' + f).size;
  if (sizes[size]) {
    console.log(f + ' (' + size + ' bytes) is same size as ' + sizes[size]);
  } else {
    sizes[size] = f;
  }
});
