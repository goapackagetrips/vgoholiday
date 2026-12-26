(()=>{
  const forms=[...document.querySelectorAll('[data-stay-search]')];
  if(!forms.length)return;
  const params=new URLSearchParams(location.search);
  const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;};
  const nextDay=value=>{
    const d=new Date(value+'T12:00:00Z');if(!Number.isFinite(d.getTime()))return '';
    d.setUTCDate(d.getUTCDate()+1);if(!Number.isFinite(d.getTime()))return '';
    const iso=d.toISOString();return /^\d{4}-/.test(iso)?iso.slice(0,10):'';
  };
  const number=(value,fallback,min,max)=>{const n=Number(value);return value!==''&&Number.isInteger(n)&&n>=min&&n<=max?n:fallback;};
  const browser=document.querySelector('[data-stay-browser]');
  const form=forms[0];
  for(const search of forms){
    for(const name of ['area','checkin','checkout','adults','children','rooms','budget']){
      const input=search.elements.namedItem(name),value=params.get(name);
      if(value!==null)input.value=value.slice(0,name==='area'?80:16);
    }
    search.elements.adults.value=number(search.elements.adults.value,2,1,100);
    search.elements.children.value=number(search.elements.children.value,0,0,30);
    search.elements.rooms.value=number(search.elements.rooms.value,1,1,30);
    if(search.elements.budget.value&&!number(search.elements.budget.value,0,1,10000000))search.elements.budget.value='';
    search.elements.checkin.min=today();
    search.elements.checkout.min=search.elements.checkin.value?nextDay(search.elements.checkin.value):today();
    search.elements.checkin.addEventListener('change',()=>{
      const arrival=search.elements.checkin.value;
      search.elements.checkin.min=today();
      search.elements.checkout.min=arrival?nextDay(arrival):today();
      if(arrival&&(!search.elements.checkout.value||search.elements.checkout.value<=arrival))search.elements.checkout.value=nextDay(arrival);
      search.elements.checkout.setCustomValidity('');
      if(browser)updateEnquiries();
    });
    search.addEventListener('input',()=>{
      search.elements.checkout.setCustomValidity('');
      search.querySelector('[data-search-error]').textContent='';
      if(browser)updateEnquiries();
    });
    search.addEventListener('submit',event=>{
      if(!validate(search)){event.preventDefault();return;}
      if(browser){event.preventDefault();applyFilters(true);}
    });
  }
  function validate(search){
    const arrival=search.elements.checkin,departure=search.elements.checkout;
    arrival.min=today();
    departure.setCustomValidity('');
    if(Boolean(arrival.value)!==Boolean(departure.value))departure.setCustomValidity('Choose both check-in and check-out dates, or clear both to browse without dates.');
    else if(arrival.value&&departure.value<=arrival.value)departure.setCustomValidity('Check-out must be after check-in.');
    const valid=search.reportValidity();
    search.querySelector('[data-search-error]').textContent=valid?'':'Please check your dates and guest details.';
    return valid;
  }
  if(!browser)return;
  browser.classList.add('is-enhanced');
  const cards=[...browser.querySelectorAll('[data-stay-id]')];
  const filters=browser.querySelector('[data-stay-filters]');
  const sort=browser.querySelector('[data-stay-sort]');
  const status=browser.querySelector('[data-browser-status]');
  const dialog=browser.querySelector('[data-shortlist-dialog]');
  const storageKey='goa-stay-shortlist-v1';
  let saved=[];
  let canPersist=true;
  try{const value=JSON.parse(localStorage.getItem(storageKey)||'[]');if(Array.isArray(value))saved=[...new Set(value)].filter(id=>cards.some(card=>card.dataset.stayId===id)).slice(0,3);}catch{}
  let dialogOpener;
  browser.querySelectorAll('[data-stay-enhanced]').forEach(element=>element.hidden=false);
  const initialType=params.get('type');
  for(const radio of filters.elements.type)radio.checked=radio.value===(['room','apartment'].includes(initialType)?initialType:'all');
  for(const input of filters.querySelectorAll('[name=feature]'))input.checked=params.getAll('feature').includes(input.value);
  sort.value=params.get('sort')==='name'?'name':'featured';

  function trip(){
    return {
      area:form.elements.area.value.trim().slice(0,80)||'Calangute',
      checkin:form.elements.checkin.value,checkout:form.elements.checkout.value,
      adults:number(form.elements.adults.value,2,1,100),children:number(form.elements.children.value,0,0,30),
      rooms:number(form.elements.rooms.value,1,1,30),budget:number(form.elements.budget.value,0,1,10000000)
    };
  }
  function preferences(){return [...filters.querySelectorAll('[name=feature]:checked')].map(input=>({value:input.value,label:input.parentElement.textContent.trim()}));}
  function enquiry(names=[]){
    const t=trip();
    const lines=[`Hi ${browser.dataset.bookingName}! Please help me plan a Goa stay.`,
      `Preferred area: ${t.area}`,
      t.checkin&&t.checkout?`Dates: ${t.checkin} to ${t.checkout}`:'Dates: to be confirmed',
      `Guests: ${t.adults} adult(s), ${t.children} child(ren)`,
      `Rooms requested: ${t.rooms}`];
    if(t.budget)lines.push(`Total stay budget: ₹${t.budget.toLocaleString('en-IN')}`);
    if(names.length)lines.push(`Stay types to discuss: ${names.join('; ')}`);
    const wanted=preferences();if(wanted.length)lines.push(`Preferences: ${wanted.map(item=>item.label).join(', ')}`);
    lines.push('Please share the exact property, recent photos, availability, guest capacity, total price with taxes, inclusions and payment/cancellation terms. This is an enquiry, not a confirmed booking.');
    return 'https://wa.me/'+browser.dataset.bookingPhone+'?text='+encodeURIComponent(lines.join('\n\n'));
  }
  function updateEnquiries(){
    if(!browser)return;
    const t=trip();
    for(const card of cards)card.querySelector('[data-stay-enquire]').href=enquiry([card.dataset.stayName]);
    browser.querySelector('[data-general-enquire]').href=enquiry();
    browser.querySelector('[data-shortlist-enquire]').href=enquiry(saved.map(id=>cards.find(card=>card.dataset.stayId===id).dataset.stayName));
    const pieces=[t.area,t.checkin&&t.checkout?`${t.checkin} → ${t.checkout}`:'Dates flexible',`${t.adults} adult${t.adults===1?'':'s'}`,`${t.children} child${t.children===1?'':'ren'}`,`${t.rooms} room${t.rooms===1?'':'s'} requested`];
    if(t.budget)pieces.push(`₹${t.budget.toLocaleString('en-IN')} total budget to discuss`);
    browser.querySelector('[data-trip-summary]').textContent=pieces.join(' · ');
  }
  function applyFilters(writeUrl=false){
    const type=filters.elements.type.value,features=preferences().map(item=>item.value);
    const area=trip().area.toLowerCase().replace(/[^a-z ]/g,'').replace(/\s+/g,' ').trim();
    const areaMatches=area==='goa'||area==='north goa'||/\bcalangute\b/.test(area);
    let count=0;
    const ordered=[...cards].sort((a,b)=>sort.value==='name'?a.dataset.stayName.localeCompare(b.dataset.stayName):Number(a.dataset.stayOrder)-Number(b.dataset.stayOrder));
    for(const card of ordered){
      const kind=card.dataset.stayKind;
      const match=areaMatches&&(type==='all'||kind===type||kind==='mixed')&&features.every(value=>card.dataset.stayFeatures.split(' ').includes(value));
      card.hidden=!match;if(match)count++;
      browser.querySelector('[data-stay-results]').append(card);
    }
    browser.querySelector('[data-stay-count]').textContent=`${count} stay type${count===1?'':'s'} to explore`;
    browser.querySelector('[data-stay-empty]').hidden=count!==0;
    updateEnquiries();
    status.textContent=count?`${count} matching stay types. Exact availability and prices are confirmed on enquiry.`:'No listed stay types match. Try fewer filters or ask us about your preferred area.';
    if(writeUrl){
      const search=new URLSearchParams();for(const [name,value] of Object.entries(trip()))if(value!==''&&(name!=='budget'||value))search.set(name,String(value));
      if(type!=='all')search.set('type',type);for(const feature of features)search.append('feature',feature);if(sort.value!=='featured')search.set('sort',sort.value);
      history.replaceState(null,'',location.pathname+'?'+search.toString()+location.hash);
    }
  }
  function persist(){try{localStorage.setItem(storageKey,JSON.stringify(saved));}catch{canPersist=false;}}
  function renderShortlist(){
    browser.querySelector('[data-shortlist-count]').textContent=String(saved.length);
    for(const button of browser.querySelectorAll('[data-save-stay]')){
      const active=saved.includes(button.dataset.saveStay);button.setAttribute('aria-pressed',String(active));
      button.firstElementChild.textContent=active?'♥':'♡';button.lastChild.textContent=active?' Saved':' Save';
    }
    const target=browser.querySelector('[data-shortlist-items]');target.replaceChildren();
    if(!saved.length){const p=document.createElement('p');p.textContent='Your shortlist is empty. Use Save on up to three stay types to compare them here.';target.append(p);}
    for(const id of saved){
      const card=cards.find(item=>item.dataset.stayId===id),article=document.createElement('article');
      const image=card.querySelector('img').cloneNode();image.loading='lazy';article.append(image);
      const title=document.createElement('h3');title.textContent=card.dataset.stayName;article.append(title);
      const description=document.createElement('p');description.textContent=card.querySelector('.stay-result-body>p:not(.eyebrow):not(.stay-result-location):not(.stay-result-confirm)').textContent;article.append(description);
      article.append(card.querySelector('.stay-feature-tags').cloneNode(true));
      const rate=document.createElement('p');rate.className='shortlist-price';rate.textContent='Personalised quote · confirm property and capacity';article.append(rate);
      const remove=document.createElement('button');remove.type='button';remove.textContent='Remove from shortlist';remove.addEventListener('click',()=>{saved=saved.filter(item=>item!==id);persist();renderShortlist();const next=target.querySelector('button')||browser.querySelector('[data-shortlist-close]');next.focus();});article.append(remove);target.append(article);
    }
    browser.querySelector('[data-shortlist-enquire]').hidden=!saved.length;
    browser.querySelector('.stay-shortlist-note').textContent=canPersist?'Saved on this browser only. Clearing your browser data removes the saved list.':'Your shortlist works in this tab only because browser storage is unavailable.';
    updateEnquiries();
  }
  for(const button of browser.querySelectorAll('[data-save-stay]'))button.addEventListener('click',()=>{
    const id=button.dataset.saveStay;
    if(saved.includes(id))saved=saved.filter(item=>item!==id);
    else if(saved.length<3)saved.push(id);
    else{status.textContent='Your shortlist has three stay types. Remove one before adding another.';return;}
    persist();renderShortlist();status.textContent=`${saved.length} stay type${saved.length===1?'':'s'} in your shortlist.`;
  });
  browser.querySelector('[data-shortlist-open]').addEventListener('click',event=>{dialogOpener=event.currentTarget;renderShortlist();dialog.showModal();});
  browser.querySelector('[data-shortlist-close]').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>dialogOpener?.focus());
  for(const link of browser.querySelectorAll('[data-stay-enquire],[data-general-enquire],[data-shortlist-enquire]'))link.addEventListener('click',event=>{if(!validate(form)){event.preventDefault();if(dialog.open)dialog.close();form.scrollIntoView({block:'center'});}else updateEnquiries();});
  filters.addEventListener('change',()=>applyFilters(true));
  filters.addEventListener('submit',event=>event.preventDefault());
  filters.addEventListener('reset',event=>{
    event.preventDefault();
    for(const input of filters.querySelectorAll('input'))input.checked=input.name==='type'&&input.value==='all';
    sort.value='featured';applyFilters(true);
  });
  browser.querySelector('[data-clear-filters]').addEventListener('click',()=>{form.elements.area.value='Calangute';filters.reset();});
  sort.addEventListener('change',()=>applyFilters(true));
  applyFilters();renderShortlist();
})();
