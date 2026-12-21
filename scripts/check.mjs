import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const root=path.resolve('dist');
const pages=fs.readdirSync(root).filter(f=>f.endsWith('.html')&&!/^google[a-f0-9]+\.html$/.test(f));
let checks=0;
for(const page of pages){const html=fs.readFileSync(path.join(root,page),'utf8');for(const tag of ['<title>','name="description"','<h1>','application/ld+json','id="main-content"']){assert(html.includes(tag),`${page}: missing ${tag}`);checks++;}for(const match of html.matchAll(/(?:href|src)="([^"#]+)(?:#[^"]*)?"/g)){const url=match[1];if(/^(https?:|tel:|mailto:|data:)/.test(url))continue;assert(fs.existsSync(path.resolve(root,url)),`${page}: missing ${url}`);checks++;}const schema=html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1];assert.equal(JSON.parse(schema).telephone,'+919604038544');checks++;assert.equal((html.match(/<h1>/g)||[]).length,1,`${page}: one H1`);}
assert(pages.length===22);assert(!fs.readFileSync(root+'/index.html','utf8').includes('CCTech'));console.log(`Passed ${checks} content, link, image and structured-data checks across ${pages.length} pages.`);


