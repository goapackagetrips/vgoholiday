import {pageUrl,breadcrumbItems,structuredData} from './seo.mjs';

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fontStylesheet='https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;450;500;550;600;650;700&family=Manrope:wght@400;500;600;650;700;750;800&display=swap';

export function renderPage(config,base,page,tourTitles){
  const url=pageUrl(base,page.file);
  const crumbs=breadcrumbItems(base,page,tourTitles);
  const breadcrumb=crumbs.length?'<nav class="container breadcrumb" aria-label="Breadcrumb"><ol>'+crumbs.map((item,i)=>'<li>'+(i===crumbs.length-1?'<span aria-current="page">'+esc(item.name)+'</span>':'<a href="'+esc(i===0?'./':item.url)+'">'+esc(item.name)+'</a>')+'</li>').join('')+'</ol></nav>':'';
  const schema=structuredData(config,base,page,tourTitles);
  const body=page.body.replace(/<div class="container breadcrumb">.*?<\/div>/s,'').replaceAll('href="index.html"','href="./"').replace(/<main([^>]*)>/,'<main$1 id="main-content">'+breadcrumb);
  return `<!doctype html><html lang="en-IN"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
${page.file==='404.html'?'<base href="'+esc(base+'/')+'">':''}
<title>${esc(page.title)}</title><meta name="description" content="${esc(page.desc)}">
<meta name="theme-color" content="#123f3b"><meta name="robots" content="${page.file==='404.html'?'noindex,follow':'index,follow,max-image-preview:large'}">
<link rel="canonical" href="${esc(url)}"><meta property="og:url" content="${esc(url)}">
<meta property="og:type" content="website"><meta property="og:locale" content="en_IN"><meta property="og:site_name" content="${esc(config.name)}">
<meta property="og:title" content="${esc(page.title)}"><meta property="og:description" content="${esc(page.desc)}">
<meta property="og:image" content="${esc(base)}/images/goa-stay-share.jpg"><meta property="og:image:alt" content="Goa Stay &amp; Trips — Goa rooms and holiday packages">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(page.title)}">
<meta name="twitter:description" content="${esc(page.desc)}"><meta name="twitter:image" content="${esc(base)}/images/goa-stay-share.jpg">
<link rel="icon" href="favicon.svg" type="image/svg+xml"><link rel="preconnect" href="https://images.unsplash.com">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${esc(fontStylesheet)}"><link rel="stylesheet" href="styles.css"><link rel="stylesheet" href="slideshow.css">
${['index.html','stays.html'].includes(page.file)?'<link rel="stylesheet" href="stay-browser.css"><script src="stay-browser.js" defer></script>':''}
${page.file==='reviews.html'?'<link rel="stylesheet" href="reviews.css"><script src="reviews.js" defer></script>':''}
<script type="application/ld+json">${JSON.stringify(schema).replace(/</g,()=>String.fromCharCode(92)+'u003c')}</script>
</head><body><a class="skip-link" href="#main-content">Skip to content</a>${body}<dialog id="photo-dialog" aria-label="Photo viewer"><button class="dialog-close" aria-label="Close photo">Close ×</button><img alt="Full supplied photo"></dialog></body></html>`;
}
