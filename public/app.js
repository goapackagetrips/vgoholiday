const menu=document.querySelector('.menu-toggle');
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');document.querySelector('#navigation').classList.toggle('open',open);});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu?.getAttribute('aria-expanded')==='true'){menu.click();menu.focus();}});
document.querySelectorAll('#navigation a').forEach(link=>link.addEventListener('click',()=>{if(menu?.getAttribute('aria-expanded')==='true')menu.click();}));
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{const filter=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));let count=0;document.querySelectorAll('[data-category]').forEach(card=>{card.hidden=filter!=='all'&&card.dataset.category!==filter;if(!card.hidden)count++;});document.querySelector('.filter-status').textContent=`${count} ${count===1?'experience':'experiences'} to explore`;}));
const date=document.querySelector('input[type=date]');
function today(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
if(date)date.min=today();
document.querySelector('#enquiry')?.addEventListener('submit',event=>{event.preventDefault();const form=event.currentTarget;date.min=today();if(!form.reportValidity())return;const data=new FormData(form);if(!data.get('name').trim()){form.elements.name.setCustomValidity('Please enter your name.');form.elements.name.reportValidity();return;}const message=`Hi VgoHoliday! I would like to plan a Goa holiday.\n\nName: ${data.get('name').trim()}\nInterested in: ${data.get('interest')}\nArrival: ${data.get('date')}\nGuests: ${data.get('guests')}\n${data.get('message').trim()?'Notes: '+data.get('message').trim()+'\n':''}\nPlease share availability, the final quote and booking details.`;const url='https://wa.me/919604038544?text='+encodeURIComponent(message);const status=form.querySelector('.form-status');status.replaceChildren();const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Open your prepared WhatsApp enquiry ↗';a.className='text-link';status.append(a);window.open(url,'_blank','noopener,noreferrer');});
document.querySelector('[name=name]')?.addEventListener('input',event=>event.target.setCustomValidity(''));
const dialog=document.querySelector('#photo-dialog');let opener;
document.querySelectorAll('[data-full]').forEach(button=>button.addEventListener('click',()=>{opener=button;const image=dialog.querySelector('img');image.src=button.dataset.full;image.alt=button.querySelector('img').alt;dialog.showModal();}));
dialog?.querySelector('button').addEventListener('click',()=>dialog.close());
dialog?.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
dialog?.addEventListener('close',()=>opener?.focus());

document.querySelectorAll('[data-mood]').forEach(button=>{
  button.addEventListener('click',()=>{
    const mood=button.dataset.mood;
    document.querySelectorAll('[data-mood]').forEach(item=>item.setAttribute('aria-selected',String(item===button)));
    document.querySelectorAll('[data-mood-panel]').forEach(panel=>{
      panel.hidden=panel.dataset.moodPanel!==mood;
    });
  });
});

document.querySelectorAll('[data-discovery]').forEach(button=>{
  button.addEventListener('click',()=>{
    const tab=button.dataset.discovery;
    document.querySelectorAll('[data-discovery]').forEach(item=>item.setAttribute('aria-selected',String(item===button)));
    document.querySelectorAll('[data-discovery-panel]').forEach(panel=>{
      panel.hidden=panel.dataset.discoveryPanel!==tab;
    });
  });
});

const slideshow=document.querySelector('.hero-slideshow');
if(slideshow){
  const slides=[...slideshow.querySelectorAll('.hero-slide')];
  const dots=[...slideshow.querySelectorAll('[data-slide]')];
  const pauseButton=slideshow.querySelector('.slide-pause');
  const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
  let current=0,paused=reducedMotion.matches,timer,hovered=false,focused=false;
  function showSlide(index){
    current=(index+slides.length)%slides.length;
    slides.forEach((slide,i)=>{slide.classList.toggle('is-active',i===current);slide.setAttribute('aria-hidden',String(i!==current));});
    dots.forEach((dot,i)=>dot.setAttribute('aria-pressed',String(i===current)));
    slideshow.querySelector('.slide-caption').textContent=`${slides[current].dataset.slideTitle} · ${current+1} / ${slides.length}`;
  }
  function schedule(){
    clearInterval(timer);
    pauseButton.textContent=paused?'Play':'Pause';
    pauseButton.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow');
    pauseButton.setAttribute('aria-pressed',String(paused));
    if(!paused&&!hovered&&!focused&&!document.hidden)timer=setInterval(()=>showSlide(current+1),6000);
  }
  slideshow.querySelector('.slide-next').addEventListener('click',()=>{showSlide(current+1);schedule();});
  slideshow.querySelector('.slide-previous').addEventListener('click',()=>{showSlide(current-1);schedule();});
  dots.forEach((dot,i)=>dot.addEventListener('click',()=>{showSlide(i);schedule();}));
  pauseButton.addEventListener('click',()=>{paused=!paused;schedule();});
  slideshow.addEventListener('mouseenter',()=>{hovered=true;schedule();});
  slideshow.addEventListener('mouseleave',()=>{hovered=false;schedule();});
  slideshow.addEventListener('focusin',()=>{focused=true;schedule();});
  slideshow.addEventListener('focusout',event=>{if(!slideshow.contains(event.relatedTarget)){focused=false;schedule();}});
  document.addEventListener('visibilitychange',schedule);
  reducedMotion.addEventListener('change',event=>{paused=event.matches;schedule();});
  schedule();
}
