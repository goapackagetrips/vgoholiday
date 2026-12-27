import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {stays,stayFeatures} from './stays.mjs';
import {additionalActivities,activityMedia} from './activity-updates.mjs';
const root=path.resolve('dist');
const pages=fs.readdirSync(root).filter(f=>f.endsWith('.html')&&!/^google[a-f0-9]+\.html$/.test(f));
const config=JSON.parse(fs.readFileSync('site.config.json','utf8'));
const base=(process.env.SITE_URL||config.url).replace(/\/$/,'');
const home=base+'/';
const decode=s=>s.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>');
const titles=new Set(),descriptions=new Set();let checks=0;
for(const page of pages){
  const html=fs.readFileSync(path.join(root,page),'utf8');
  assert(!/vgo\s*holidays?/i.test(html.replaceAll(config.email,'')),`${page}: obsolete public brand`);
  assert(html.includes(`property="og:site_name" content="${config.name.replaceAll('&','&amp;')}"`),`${page}: consistent social site name`);checks+=2;
  for(const tag of ['<title>','name="description"','<h1>','application/ld+json','id="main-content"']){assert(html.includes(tag),`${page}: missing ${tag}`);checks++;}
  const url=base+'/'+(page==='index.html'?'':page);
  const title=decode(html.match(/<title>(.*?)<\/title>/s)[1]);
  const description=decode(html.match(/name="description" content="([^"]*)"/)[1]);
  assert(title.trim()&&!titles.has(title),`${page}: empty/duplicate title`);titles.add(title);
  assert(description.trim()&&!descriptions.has(description),`${page}: empty/duplicate description`);descriptions.add(description);checks+=2;
  assert(html.includes(`rel="canonical" href="${url}"`),`${page}: preferred canonical`);checks++;
  assert(!html.includes('href="index.html"'),`${page}: link to the preferred home URL`);checks++;
  const robots=html.match(/name="robots" content="([^"]+)"/)[1];
  assert(page==='404.html'?robots.includes('noindex'):!robots.includes('noindex'),`${page}: correct crawl directive`);checks++;
  assert.equal((html.match(/<h1>/g)||[]).length,1,`${page}: one H1`);checks++;
  for(const match of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    const raw=decode(match[1]);if(/^(tel:|mailto:|data:)/.test(raw))continue;
    const target=new URL(raw,url);
    if(target.origin!==new URL(base).origin)continue;
    const prefix=new URL(home).pathname;
    assert(target.pathname.startsWith(prefix),`${page}: link outside deployment path`);
    let relative=decodeURIComponent(target.pathname.slice(prefix.length));if(!relative||relative.endsWith('/'))relative+='index.html';
    const file=path.resolve(root,relative);assert(file.startsWith(root+path.sep),`${page}: link outside output`);
    assert(fs.existsSync(file),`${page}: missing ${raw}`);checks++;
    if(target.hash&&relative.endsWith('.html')){const destination=fs.readFileSync(file,'utf8');assert(destination.includes(`id="${decodeURIComponent(target.hash.slice(1))}"`),`${page}: missing anchor ${raw}`);checks++;}
  }
  const graph=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];
  assert(Array.isArray(graph),`${page}: structured data graph`);
  const organization=graph.find(x=>x['@type']==='Organization');assert.equal(organization?.telephone,'+'+config.phone);assert.equal(organization?.email,config.email);assert.equal(organization?.url,home);
  const website=graph.find(x=>x['@type']==='WebSite');assert.equal(website?.url,home);assert.equal(website?.name,config.name);
  assert.equal(organization?.name,config.name);checks++;
  const webPage=graph.find(x=>['WebPage','CollectionPage','ContactPage'].includes(x['@type']));assert.equal(webPage?.url,url);assert.equal(webPage?.name,title);assert.equal(webPage?.isPartOf?.['@id'],website['@id']);checks+=9;
  const breadcrumb=graph.find(x=>x['@type']==='BreadcrumbList');
  if(!['index.html','404.html'].includes(page)){
    assert(breadcrumb&&html.includes('aria-label="Breadcrumb"'),`${page}: visible and structured breadcrumbs`);
    assert.equal(breadcrumb.itemListElement.at(-1).item,url);
    breadcrumb.itemListElement.forEach((item,i)=>{assert.equal(item.position,i+1);assert(item.name&&item.item.startsWith(home));});checks+=3;
  }
  assert(!graph.some(x=>['Hotel','LocalBusiness','TravelAgency'].includes(x['@type'])),`${page}: online-only business markup`);checks++;
}
const sitemap=fs.readFileSync(root+'/sitemap.xml','utf8');
const locations=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>decode(m[1]));
const expected=pages.filter(p=>!['404.html','privacy.html'].includes(p)).map(p=>base+'/'+(p==='index.html'?'':p));
assert.deepEqual([...locations].sort(),expected.sort());assert.equal(new Set(locations).size,locations.length);checks+=2;
assert(fs.readFileSync(root+'/robots.txt','utf8').includes('Sitemap: '+base+'/sitemap.xml'));checks++;
assert(fs.readFileSync(root+'/404.html','utf8').includes('<base href="'+home+'">'));checks++;
assert(!fs.readFileSync(root+'/styles.css','utf8').includes('@import'));checks++;
assert.equal(pages.length,22+additionalActivities.length);assert(!fs.readFileSync(root+'/index.html','utf8').includes('CCTech'));
for(const activity of additionalActivities){
  assert(fs.existsSync(path.join(root,activity.slug+'.html')),`${activity.slug}: detail page`);
  assert(locations.includes(base+'/'+activity.slug+'.html'),`${activity.slug}: included in sitemap`);checks+=2;
}
for(const [slug,media] of Object.entries(activityMedia)){
  const html=fs.readFileSync(path.join(root,slug+'.html'),'utf8');
  for(const photo of media.gallery){assert(html.includes(`data-full="images/${photo.file}"`),`${slug}: full photo ${photo.file}`);checks++;}
}
const stayHtml=fs.readFileSync(root+'/stays.html','utf8');
assert.equal(new Set(stays.map(stay=>stay.id)).size,stays.length,'Stay IDs must be unique');checks++;
for(const stay of stays){
  assert.equal([...stayHtml.matchAll(new RegExp(`data-stay-id="${stay.id}"`,'g'))].length,1,`Exactly one result for ${stay.id}`);
  assert(stay.features.every(feature=>Object.hasOwn(stayFeatures,feature)),`${stay.id}: supported preference filters`);checks+=2;
}
for(const file of ['index.html','stays.html']){
  const html=fs.readFileSync(root+'/'+file,'utf8');
  assert(html.includes('data-stay-search')&&html.includes('stay-browser.js')&&html.includes('stay-browser.css'),`${file}: stay search assets`);
  for(const field of ['checkin','checkout','adults','children','rooms','budget'])assert(html.includes(`name="${field}"`),`${file}: search field ${field}`);checks+=7;
}
console.log(`Passed ${checks} metadata, canonical, link, anchor, sitemap and structured-data checks across ${pages.length} pages.`);


