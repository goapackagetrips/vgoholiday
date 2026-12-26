import {stayFeatures} from './stays.mjs';

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export function staySearchForm(){
  return `<form class="stay-search" data-stay-search action="stays.html" method="get">
    <div class="stay-search-fields">
      <label class="stay-search-area">Preferred Goa area<input name="area" value="Calangute" maxlength="80" list="goa-areas" autocomplete="off" required><datalist id="goa-areas"><option value="Calangute"><option value="North Goa"><option value="Baga"><option value="Candolim"><option value="South Goa"></datalist></label>
      <label class="stay-date">Check-in<input name="checkin" type="date"></label>
      <label class="stay-date">Check-out<input name="checkout" type="date"></label>
      <label class="stay-occupancy">Adults<input name="adults" type="number" min="1" max="100" value="2" required></label>
      <label class="stay-occupancy">Children<input name="children" type="number" min="0" max="30" value="0" required></label>
      <label class="stay-occupancy">Rooms wanted<input name="rooms" type="number" min="1" max="30" value="1" required></label>
      <label class="stay-search-budget">Total stay budget · ₹<input name="budget" type="number" min="1" max="10000000" placeholder="Optional"></label>
      <button class="button stay-search-submit" type="submit">Explore stays <span aria-hidden="true">↗</span></button>
    </div>
    <p class="stay-search-error" data-search-error role="alert"></p>
    <p class="stay-search-note">Browse stay types, then request a quote. Dates, guests and budget are enquiry preferences; availability and prices are confirmed by our team.</p>
  </form>`;
}

export function homeStayFinder(){
  const choices=[
    ['room','beach-rooms.jpg','Rooms for your Goa break','Rooms and extra-bed options','type=room'],
    ['apartment','1bhk-kitchen.jpg','Space to make yourself at home','1BHK and 2BHK apartments','type=apartment'],
    ['kitchen','2bhk-kitchen.png','Your own kitchen, your own pace','Explore kitchen options','feature=kitchen'],
    ['pool','rooftop-pool.jpg','A little time by the pool','Explore poolside stay types','feature=pool']
  ];
  return `<section class="stay-finder-home container" id="find-stay" aria-label="Find your Goa stay">
    <div class="finder-heading"><div><p class="eyebrow">YOUR DATES. YOUR PEOPLE. YOUR GOA.</p><h2>Find your <em>holiday base.</em></h2></div><a class="text-link" href="stays.html">Browse all stay types ↗</a></div>
    ${staySearchForm()}
    <div class="stay-type-links">${choices.map(([,image,title,desc,query])=>`<a href="stays.html?${esc(query)}"><img src="images/${image}" alt="" loading="lazy" width="500" height="350"><div><h3>${title}</h3><p>${desc} <span aria-hidden="true">↗</span></p></div></a>`).join('')}</div>
  </section>`;
}

export function renderStayBrowser(stays,config){
  const wa=message=>`https://wa.me/${config.phone}?text=${encodeURIComponent(message)}`;
  return `<section class="stay-browser container" id="stay-options" data-stay-browser data-booking-phone="${esc(config.phone)}" data-booking-name="${esc(config.name)}">
    <div class="finder-heading"><div><p class="eyebrow">ROOMS · APARTMENTS · CALANGUTE</p><h2>Find a stay type<br><em>that fits your plans.</em></h2></div><a class="text-link" href="goa-guide.html#choose-goa-hotel">Help choosing a Goa stay ↗</a></div>
    ${staySearchForm()}
    <p class="stay-collection-note">These ${stays.length} options are <strong>stay types from our supplied photo collection</strong>, not named hotel listings or live availability. The collection focuses on Calangute. Exact properties, guest capacity, beach distance and facilities are confirmed in your quote.</p>
    <p class="stay-trip-summary" data-trip-summary></p>
    <div class="stay-browser-layout">
      <aside class="stay-filter-aside" data-stay-enhanced hidden><details class="stay-filter-panel" open><summary>Refine your stay types</summary>
        <form data-stay-filters>
          <fieldset><legend>Accommodation</legend>${[['all','All stay types'],['room','Rooms'],['apartment','Apartments']].map(([value,label])=>`<label><input type="radio" name="type" value="${value}" ${value==='all'?'checked':''}>${label}</label>`).join('')}</fieldset>
          <fieldset><legend>Preferences</legend>${Object.entries(stayFeatures).map(([value,label])=>`<label><input type="checkbox" name="feature" value="${value}">${label}</label>`).join('')}</fieldset>
          <button class="text-link stay-reset" type="reset">Clear filters</button>
        </form><p>Filters match the stay types pictured. Tell us which facilities you need in the final property.</p>
      </details></aside>
      <div class="stay-results">
        <div class="stay-results-toolbar"><div><h3 data-stay-count>${stays.length} stay types to explore</h3><p>Compare options. Ask for your dates.</p></div><div class="stay-results-tools" data-stay-enhanced hidden><label>Sort by<select data-stay-sort><option value="featured">Collection order</option><option value="name">Name A–Z</option></select></label><button class="shortlist-open" data-shortlist-open type="button">Shortlist (<span data-shortlist-count>0</span>/3)</button></div></div>
        <p class="stay-browser-status" data-browser-status role="status" aria-live="polite"></p>
        <div class="stay-result-list" data-stay-results>${stays.map((s,index)=>`<article class="stay-result" id="stay-${s.id}" data-stay-id="${s.id}" data-stay-kind="${s.kind}" data-stay-features="${s.features.join(' ')}" data-stay-name="${esc(s.name)}" data-stay-order="${index}">
          <button class="stay-result-photo gallery-button" data-full="images/${s.image}" aria-label="View photos of ${esc(s.name)}"><img src="images/${s.image}" alt="${esc(s.name)} — supplied room photo collage" width="800" height="650" loading="lazy"><span>View room photos ↗</span></button>
          <div class="stay-result-body"><p class="eyebrow">${s.tag}</p><h3>${s.name}</h3><p class="stay-result-location">Calangute collection · North Goa</p><p>${s.desc}</p><ul class="stay-feature-tags">${(s.features.length?s.features.map(f=>stayFeatures[f]):['Private apartment layout']).map(f=>`<li>${f}</li>`).join('')}${s.bedrooms?`<li>${s.bedrooms} bedroom${s.bedrooms>1?'s':''}</li>`:''}</ul><p class="stay-result-confirm">Exact property and inclusions confirmed before booking.</p></div>
          <div class="stay-result-actions"><button class="stay-save" type="button" data-save-stay="${s.id}" aria-pressed="false" aria-label="Save ${esc(s.name)}" data-stay-enhanced hidden><span aria-hidden="true">♡</span> Save</button><div><strong>Personalised quote</strong><small>For your dates and guests</small></div><a class="button" data-stay-enquire href="${wa(`Hi ${config.name}! I am interested in ${s.name}. Please confirm the property, availability, total quote and booking terms for my dates.`)}">Request quote <span aria-hidden="true">↗</span></a></div>
        </article>`).join('')}</div>
        <div class="stay-empty" data-stay-empty hidden><p class="eyebrow">LET’S FIND ANOTHER WAY</p><h3>No listed stay types match this selection.</h3><p>Try fewer filters, or ask our team about your preferred Goa area. We will check options directly.</p><button class="button" data-clear-filters type="button">Clear filters</button> <a class="text-link" data-general-enquire href="${wa(`Hi ${config.name}! Please help me find a Goa stay for my dates and budget.`)}">Ask our team on WhatsApp ↗</a></div>
        <noscript><p class="rate-note">All stay types are shown below the search form. Call or use a Request quote link and share your dates. Interactive filters and the shortlist need JavaScript.</p></noscript>
      </div>
    </div>
    <dialog class="stay-shortlist-dialog" data-shortlist-dialog aria-labelledby="stay-shortlist-title"><div class="shortlist-heading"><div><p class="eyebrow">YOUR FAVOURITES, SIDE BY SIDE</p><h2 id="stay-shortlist-title">Your stay <em>shortlist.</em></h2></div><button type="button" data-shortlist-close aria-label="Close stay shortlist">Close ×</button></div><p>Compare up to three stay types. Save your preferences, then ask us to confirm the exact properties and rates.</p><div class="stay-shortlist-items" data-shortlist-items></div><a class="button" data-shortlist-enquire href="${wa(`Hi ${config.name}! Please help me compare Goa stay options.`)}">Enquire about shortlist ↗</a><p class="stay-shortlist-note">Saved on this browser only. Clearing your browser data removes the saved list.</p></dialog>
  </section>`;
}
