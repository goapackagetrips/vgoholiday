const pageLabels={
  'tours.html':'Goa experiences',
  'stays.html':'Goa rooms & apartments',
  'packages.html':'Goa holiday packages',
  'goa-guide.html':'Goa travel guide',
  'contact.html':'Contact VgoHoliday',
  'privacy.html':'Privacy & booking information'
};

export function pageUrl(base,file){
  return `${base.replace(/\/$/,'')}/${file==='index.html'?'':file}`;
}

export function breadcrumbItems(base,page,tourTitles){
  if(['index.html','404.html'].includes(page.file))return [];
  const items=[{name:'Home',url:pageUrl(base,'index.html')}];
  const tourTitle=tourTitles[page.file.replace(/\.html$/,'')];
  if(tourTitle)items.push({name:'Goa experiences',url:pageUrl(base,'tours.html')});
  items.push({name:tourTitle||pageLabels[page.file]||page.title.split(' | ')[0],url:pageUrl(base,page.file)});
  return items;
}

export function structuredData(config,base,page,tourTitles){
  const home=pageUrl(base,'index.html');
  const url=pageUrl(base,page.file);
  const orgId=home+'#organization';
  const siteId=home+'#website';
  const crumbs=breadcrumbItems(base,page,tourTitles);
  const pageType=page.file==='contact.html'?'ContactPage':['tours.html','stays.html','packages.html'].includes(page.file)?'CollectionPage':'WebPage';
  const graph=[{
    '@type':'Organization','@id':orgId,name:config.name,alternateName:'Vgo Holidays',url:home,
    description:'Online booking enquiries for Goa rooms, holiday apartments, sightseeing, cruises and travel packages.',
    telephone:'+'+config.phone,email:config.email,
    logo:pageUrl(base,'favicon.svg'),
    contactPoint:{'@type':'ContactPoint',telephone:'+'+config.phone,email:config.email,contactType:'booking enquiries',areaServed:'Goa, India'}
  },{
    '@type':'WebSite','@id':siteId,url:home,name:config.name,alternateName:'Vgo Holidays',
    inLanguage:'en-IN',publisher:{'@id':orgId}
  },{
    '@type':pageType,'@id':url+'#webpage',url,name:page.title,description:page.desc,
    inLanguage:'en-IN',isPartOf:{'@id':siteId},publisher:{'@id':orgId},
    ...(crumbs.length?{breadcrumb:{'@id':url+'#breadcrumb'}}:{})
  }];
  if(crumbs.length)graph.push({
    '@type':'BreadcrumbList','@id':url+'#breadcrumb',
    itemListElement:crumbs.map((item,i)=>({'@type':'ListItem',position:i+1,name:item.name,item:item.url}))
  });
  return {'@context':'https://schema.org','@graph':graph};
}
