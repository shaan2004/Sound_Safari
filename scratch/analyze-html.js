import fs from 'fs';
import path from 'path';

const filePath = 's:/Intern_projects/sound_safari/.next/server/app/index.html';
const content = fs.readFileSync(filePath, 'utf-8');

console.log('Total length:', content.length);

// Find length of script tags
const scriptRegex = /<script[^>]*>([\s\S]*?)<\/script>/gi;
let scriptCount = 0;
let totalScriptLength = 0;
let match;
while ((match = scriptRegex.exec(content)) !== null) {
  scriptCount++;
  totalScriptLength += match[0].length;
  if (match[0].length > 5000) {
    console.log(`Script ${scriptCount}: length=${match[0].length}, attributes=${match[0].substring(0, 100)}...`);
  }
}
console.log('Total scripts count:', scriptCount);
console.log('Total scripts length:', totalScriptLength);

// Find length of style tags
const styleRegex = /<style[^>]*>([\s\S]*?)<\/style>/gi;
let styleCount = 0;
let totalStyleLength = 0;
while ((match = styleRegex.exec(content)) !== null) {
  styleCount++;
  totalStyleLength += match[0].length;
  console.log(`Style ${styleCount}: length=${match[0].length}, attributes=${match[0].substring(0, 100)}...`);
}
console.log('Total styles count:', styleCount);
console.log('Total styles length:', totalStyleLength);

// Find other big parts
console.log('HTML without scripts and styles length:', content.replace(scriptRegex, '').replace(styleRegex, '').length);
