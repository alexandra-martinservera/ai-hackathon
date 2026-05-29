const fs = require('fs');
const { DOMParser } = require('xmldom');

// Read XML file
const xml = fs.readFileSync('categories.xml', 'utf-8');

// Parse XML
const parser = new DOMParser();
const xmlDoc = parser.parseFromString(xml, 'text/xml');

const categories = [];
const categoryElements = xmlDoc.getElementsByTagName('category');

for (let i = 0; i < categoryElements.length; i++) {
  const cat = categoryElements[i];
  const name = cat.getAttribute('name');
  const displayNameEl = cat.getElementsByTagName('display-name')[0];
  const parentEl = cat.getElementsByTagName('parent')[0];
  
  if (name && displayNameEl) {
    categories.push({
      name: name,
      displayName: displayNameEl.textContent,
      parent: parentEl ? parentEl.getAttribute('name') : null
    });
  }
}

// Write JSON
fs.writeFileSync('public/categories.json', JSON.stringify(categories, null, 2));

console.log(`Converted ${categories.length} categories to JSON`);
