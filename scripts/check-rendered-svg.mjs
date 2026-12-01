// Rendered check: SVG node text must fit inside its box. Needs a browser, so it is not in the CI gate suite.
// PLAYWRIGHT_MODULE=<path>/node_modules/playwright node scripts/check-rendered-svg.mjs [url-or-file ...]
import {createRequire} from 'node:module';
import {resolve,dirname} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
if(!process.env.PLAYWRIGHT_MODULE)throw Error('Set PLAYWRIGHT_MODULE to the installed Playwright module');
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE);
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const targets=process.argv.slice(2).length?process.argv.slice(2):['resume-overview.html','projects/study-atlas.html','projects/transcribe-for-x.html','projects/windowphase.html'].map(f=>pathToFileURL(resolve(root,'app/public',f)).href);
const browser=await chromium.launch();let failures=0;
try{for(const url of targets)for(const lang of ['en','zh-TW']){
 const page=await browser.newPage({viewport:{width:1440,height:900}});
 await page.goto(url,{waitUntil:'load'});
 await page.evaluate(l=>document.querySelector(`[data-resume-language="${l}"],[data-select-language="${l}"]`)?.click(),lang);
 const bad=await page.evaluate(()=>{const out=[];
  for(const svg of document.querySelectorAll('svg')){
   const rects=[...svg.querySelectorAll('rect')].filter(r=>r.getClientRects().length).map(r=>r.getBBox());
   for(const t of svg.querySelectorAll('text')){
    if(!t.getClientRects().length||!t.textContent.trim())continue;
    const b=t.getBBox(),cx=b.x+b.width/2,cy=b.y+b.height/2;
    const box=rects.filter(r=>cx>=r.x&&cx<=r.x+r.width&&cy>=r.y&&cy<=r.y+r.height).sort((a,c)=>a.width*a.height-c.width*c.height)[0];
    if(box&&(b.x<box.x-1||b.x+b.width>box.x+box.width+1))out.push(t.textContent.trim());
   }}
  return out;});
 await page.close();
 for(const text of bad)console.log(`✗ ${url} [${lang}] text overflows its box: ${text}`);
 failures+=bad.length;
}}finally{await browser.close();}
console.log(failures?`${failures} overflowing SVG labels`:'✓ No SVG label overflows its box');
process.exit(failures?1:0);
