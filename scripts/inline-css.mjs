import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

async function getHtmlFiles(dir) {
  let results = [];
  const list = await fs.readdir(dir, { withFileTypes: true });
  for (const file of list) {
    const filePath = path.join(dir, file.name);
    if (file.isDirectory()) {
      results = results.concat(await getHtmlFiles(filePath));
    } else if (file.name.endsWith('.html')) {
      results.push(filePath);
    }
  }
  return results;
}

async function inlineCss() {
  console.log('Starting CSS inliner script...');
  const appDir = path.join(projectRoot, '.next/server/app');
  const pagesDir = path.join(projectRoot, '.next/server/pages');
  
  const dirs = [];
  try {
    await fs.access(appDir);
    dirs.push(appDir);
  } catch (e) {
    console.log('.next/server/app does not exist');
  }
  try {
    await fs.access(pagesDir);
    dirs.push(pagesDir);
  } catch (e) {
    console.log('.next/server/pages does not exist');
  }

  let htmlFiles = [];
  for (const dir of dirs) {
    htmlFiles = htmlFiles.concat(await getHtmlFiles(dir));
  }

  console.log(`Found ${htmlFiles.length} HTML files to process.`);

  let totalLinksInlined = 0;

  for (const htmlFile of htmlFiles) {
    let content = await fs.readFile(htmlFile, 'utf-8');
    
    // Match: <link rel="stylesheet" href="/_next/static/css/..." ...>
    // Handles various attribute orderings and data attributes.
    const linkRegex = /<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*\/?>/g;
    let match;
    let modified = false;
    
    // We must reset the regex index or search sequentially
    const linksToReplace = [];
    while ((match = linkRegex.exec(content)) !== null) {
      const fullTag = match[0];
      const href = match[1];
      if (href.startsWith('/_next/')) {
        linksToReplace.push({ fullTag, href });
      }
    }

    for (const { fullTag, href } of linksToReplace) {
      const relPath = href.replace('/_next/', '');
      const cssPath = path.join(projectRoot, '.next', relPath);
      
      try {
        const cssContent = await fs.readFile(cssPath, 'utf-8');
        // Inline the CSS content
        // Passing a function to replace prevents '$' in CSS from being interpreted as replacement patterns
        content = content.replace(fullTag, () => `<style data-inlined="${relPath}">${cssContent}</style>`);
        modified = true;
        totalLinksInlined++;
        console.log(`  Inlined ${relPath} into ${path.relative(projectRoot, htmlFile)}`);
      } catch (err) {
        console.error(`  Failed to read CSS file ${cssPath}:`, err.message);
      }
    }

    if (modified) {
      await fs.writeFile(htmlFile, content, 'utf-8');
    }
  }

  console.log(`CSS Inlining completed successfully! Total links inlined: ${totalLinksInlined}`);
}

inlineCss().catch((err) => {
  console.error('Error during CSS inlining:', err);
  process.exit(1);
});
