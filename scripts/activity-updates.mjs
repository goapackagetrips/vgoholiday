export const additionalActivities=[
  {slug:'dolphin-boat-trip',name:'Dolphin boat trip & sightseeing',tag:'ONE HOUR ON THE WATER',category:'Cruises',price:450,priceUnit:'',time:'1 hour · departure confirmed on enquiry',image:'dolphin-trip-brochure.jpg',desc:'Enquire about a one-hour dolphin boat trip with music and sightseeing, advertised from ₹450 in the supplied brochure.',stops:['One-hour boat trip as advertised','Dolphin-watching opportunity','Music on board as listed in the brochure','Coastal sightseeing from the boat'],details:'The supplied brochure lists ₹450 and a one-hour trip. Confirm whether the rate is per person or per group, the departure point, current price, child policy and inclusions before booking. Dolphin sightings are not guaranteed; the route and operation depend on conditions.'},
  {slug:'jet-ski',name:'A jet ski day in Goa',tag:'WATERSPORTS · JET SKI',category:'Adventure',price:null,time:'Ride duration and slots confirmed on enquiry',image:'jet-ski-goa.jpg',photoOnly:true,desc:'Add a jet ski ride to your Goa beach plans. Ask us about the available location, ride duration, operator and a quote for your group.',stops:['Jet ski ride enquiry','Available location and slot check','Ask about an instructor-assisted ride','Combine with other watersports on request'],details:'Confirm the ride duration, supervision, equipment, eligibility requirements, pickup arrangements and final quote. A standalone jet ski ride is separate from the scuba and watersports combo unless your quote includes it.'},
  {slug:'banana-ride',name:'Banana boat ride with your crew',tag:'WATERSPORTS · BANANA RIDE',category:'Adventure',price:null,time:'Ride duration and slots confirmed on enquiry',image:'banana-ride-goa.jpg',photoOnly:true,desc:'Enquire about a banana boat ride for your Goa outing. Share your group size and dates so we can check the location, ride details and current rate.',stops:['Banana boat ride enquiry','Group and slot requirements','Available beach location check','Optional watersports combination'],details:'Ask about the operator, guest limits, ride duration, briefing and equipment before you decide. Availability depends on operating conditions. Confirm what is included in a standalone ride or combined quote.'},
  {slug:'bumper-ride',name:'A splash-filled bumper ride',tag:'WATERSPORTS · BUMPER RIDE',category:'Adventure',price:null,time:'Ride duration and slots confirmed on enquiry',image:'bumper-ride-goa.jpg',photoOnly:true,desc:'Bring a bumper boat ride into your Goa plans. Contact us for available slots, group requirements, the exact location and a personalised quote.',stops:['Bumper ride enquiry','Available slots for your group','Location and ride duration check','Add to a watersports day on request'],details:'Confirm the equipment, supervision, eligibility, group capacity and current price with our team. The standalone ride has no fixed advertised rate here; the package inclusions depend on your confirmed quote.'},
  {slug:'kayaking',name:'Paddle through a quieter Goa',tag:'KAYAKING · WATER & GREENERY',category:'Nature',price:null,time:'Route, duration and slots confirmed on enquiry',image:'kayaking-goa.jpg',photoOnly:true,desc:'Enquire about kayaking in Goa, inspired by the supplied waterway photo. Share your dates and group size for a confirmed route, duration and quote.',stops:['Kayaking enquiry','Available waterway and route check','Ask about guide and equipment arrangements','Private or group requirements to discuss'],details:'Confirm the exact location, guide arrangements, equipment, suitability for your group, weather conditions and final price. The supplied photo is an activity reference, not a guarantee of a specific route or operator.'},
  {slug:'private-yacht',name:'Your own Goa yacht outing',tag:'YACHTS · PRIVATE CELEBRATIONS',category:'Cruises',price:null,time:'Charter duration and departure confirmed on enquiry',image:'private-yacht-goa.jpg',photoOnly:true,desc:'Plan a private yacht enquiry for a Goa outing or celebration. Ask for the available vessel, guest capacity, charter duration and a written quote.',stops:['Private yacht charter enquiry','Vessel and guest-capacity check','Departure point and duration planning','Celebration requests to discuss'],details:'The supplied yacht and celebration photos are references. Confirm the actual vessel, capacity, permitted activities, boarding point, food or decoration requests, total cost and cancellation terms. No yacht model, decoration or meal is included until confirmed in writing.'}
];

export const activityTitles={
  'dolphin-boat-trip':'Dolphin Boat Trip & Sightseeing in Goa',
  'jet-ski':'Jet Ski Ride in Goa',
  'banana-ride':'Banana Boat Ride in Goa',
  'bumper-ride':'Bumper Ride in Goa',
  'kayaking':'Kayaking in Goa',
  'private-yacht':'Private Yacht Charter Enquiries in Goa'
};

const photo=(file,width,height,caption)=>({file,width,height,caption});
const photos={
  dolphin:photo('dolphin-trip-brochure.jpg',1600,1600,'Supplied dolphin-trip brochure · one hour · from ₹450; confirm the rate basis.'),
  jet:photo('jet-ski-goa.jpg',1024,768,'Jet ski ride · supplied activity photo.'),
  bumper:photo('bumper-ride-goa.jpg',695,441,'Bumper ride · supplied activity photo.'),
  banana:photo('banana-ride-goa.jpg',416,738,'Banana boat ride · supplied activity photo.'),
  kayak:photo('kayaking-goa.jpg',437,457,'Kayaking on a green waterway · confirm the available route.'),
  falls:photo('dudhsagar-visitor-photo.jpg',480,639,'Dudhsagar visitor scene · access depends on the operating conditions.'),
  waterfall:photo('dudhsagar-scenery.jpg',415,739,'Dudhsagar scenery · supplied reference image, not a rail itinerary.'),
  viewpoint:photo('dona-paula-viewpoint.jpg',1080,1351,'Dona Paula viewpoint · ask whether this can fit your sightseeing route.'),
  church:photo('old-goa-church.jpg',1080,810,'Old Goa church · supplied sightseeing photo.'),
  cruise:photo('goa-evening-cruise.jpg',698,439,'Evening cruise reference · the allocated vessel is confirmed before booking.'),
  bridge:photo('mandovi-bridge-cruise.jpg',1600,1197,'Cruise and bridge views · supplied reference photograph.'),
  celebration:photo('yacht-celebration-goa.jpg',693,442,'Yacht celebration reference · vessel and decorations are confirmed separately.'),
  yacht:photo('private-yacht-goa.jpg',547,365,'Private yacht reference · ask for the exact available vessel.'),
  group:photo('group-boat-goa.jpg',695,441,'Group boat outing reference · confirm the vessel and guest capacity.')
};

export const activityMedia={
  'dolphin-boat-trip':{gallery:[photos.dolphin,photos.group]},
  'jet-ski':{gallery:[photos.jet,photos.bumper,photos.banana]},
  'banana-ride':{gallery:[photos.banana,photos.jet,photos.bumper]},
  'bumper-ride':{gallery:[photos.bumper,photos.banana,photos.jet]},
  'kayaking':{gallery:[photos.kayak]},
  'private-yacht':{gallery:[photos.yacht,photos.celebration]},
  'scuba-watersports':{cardImage:'images/jet-ski-goa.jpg',gallery:[photos.jet,photos.banana,photos.bumper]},
  'mandovi-cruises':{cardImage:'images/mandovi-bridge-cruise.jpg',gallery:[photos.bridge,photos.cruise,photos.group]},
  'family-dinner-cruise':{cardImage:'images/goa-evening-cruise.jpg',gallery:[photos.cruise,photos.bridge]},
  'dudhsagar-spice':{cardImage:'images/dudhsagar-visitor-photo.jpg',gallery:[photos.falls,photos.waterfall,photos.church]},
  'south-goa-tour':{cardImage:'images/old-goa-church.jpg',gallery:[photos.church,photos.viewpoint]},
  'old-goa-walk':{cardImage:'images/old-goa-church.jpg',heroPhoto:photos.church,gallery:[photos.church]}
};

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export function activityGallery(t){
  if(!t.gallery?.length)return '';
  return `<section class="gallery activity-gallery container" id="activity-photos" aria-label="${esc(t.name)} photos"><div class="section-title"><div><p class="eyebrow">A CLOSER LOOK</p><h2>Your Goa plans,<br><em>in pictures.</em></h2></div><p>Open a photo for the full view.</p></div><p class="activity-gallery-note">Photos supplied for reference. The exact location, vessel, operator and inclusions are confirmed in your quote. Photos of related activities do not add them to your package.</p><div class="gallery-grid">${t.gallery.map(p=>`<figure class="activity-photo"><button class="gallery-button" data-full="images/${p.file}" aria-label="Open photo: ${esc(p.caption)}"><img src="images/${p.file}" alt="${esc(p.caption)}" loading="lazy" width="${p.width}" height="${p.height}"><span>View full photo ↗</span></button><figcaption>${esc(p.caption)}</figcaption></figure>`).join('')}</div></section>`;
}

export function activityPhotoHero(t){
  const p=t.heroPhoto||(t.photoOnly?t.gallery?.[0]:null);
  if(!p)return null;
  return `<figure class="activity-hero-media"><button class="gallery-button" data-full="images/${p.file}" aria-label="Open activity photo"><img src="images/${p.file}" alt="${esc(p.caption)}" width="${p.width}" height="${p.height}"><span>View full photo ↗</span></button><figcaption>${esc(p.caption)}</figcaption></figure>`;
}
