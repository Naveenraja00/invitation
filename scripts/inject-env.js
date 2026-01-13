const fs = require('fs');
const path = require('path');

const file = path.resolve(process.cwd(), 'index.html');
let html = fs.readFileSync(file, 'utf8');

const apiUrl = process.env.API_URL || '';
const accessKey = process.env.ACCESS_KEY || '';

html = html.split('__API_URL__').join(apiUrl);
html = html.split('__ACCESS_KEY__').join(accessKey);

fs.writeFileSync(file, html, 'utf8');
console.log('Injected env into', file);
