import fs from 'fs';

const html = fs.readFileSync('temp.html', 'utf-8');
const blocks = html.split('single_cause');
blocks.forEach((block, i) => {
  if (i === 0) return;
  const titleMatch = block.match(/<h4>(.*?)<\/h4>/);
  const pMatch = block.match(/<p>(.*?)<\/p>/s);
  const imgMatch = block.match(/<img src="(.*?)"/);
  const dateMatch = block.match(/<span>Date: (.*?)<\/span>/);
  const hrefMatch = block.match(/href="(.*?)"/);
  
  if(titleMatch) {
    console.log(`--- News ${i} ---`);
    console.log(`Title: ${titleMatch[1].trim()}`);
    console.log(`Content: ${pMatch ? pMatch[1].trim() : ''}`);
    console.log(`Image: ${imgMatch ? imgMatch[1].trim() : ''}`);
    console.log(`Date: ${dateMatch ? dateMatch[1].trim() : ''}`);
    console.log(`Link: ${hrefMatch ? hrefMatch[1].trim() : ''}`);
  }
});
