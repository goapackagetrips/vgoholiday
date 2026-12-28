const reviewForm=document.querySelector('#review-feedback');
reviewForm?.addEventListener('submit',event=>{
  event.preventDefault();
  const name=reviewForm.elements.displayName;
  const feedback=reviewForm.elements.feedback;
  name.setCustomValidity(name.value.trim()?'':'Please enter a display name.');
  feedback.setCustomValidity(feedback.value.trim().length>=10?'':'Please enter at least 10 characters of feedback.');
  if(!reviewForm.reportValidity())return;
  const data=new FormData(reviewForm);
  const consent=data.has('publishConsent')?'Yes — you may publish my feedback and display name on the website after checking it.':'No — private feedback only. Do not publish my feedback or display name.';
  const message=`Hi Goa Stay & Trips! Here is my customer feedback.\n\nDisplay name: ${name.value.trim()}\nService: ${data.get('experience')}\nRating: ${data.get('rating')} / 5\nFeedback: ${feedback.value.trim()}\n\nPermission to publish: ${consent}`;
  const link=document.createElement('a');
  link.href='https://wa.me/919604038544?text='+encodeURIComponent(message);
  link.target='_blank';link.rel='noopener noreferrer';link.className='button';
  link.textContent='Open WhatsApp to send your feedback ↗';
  const status=reviewForm.querySelector('.review-status');
  status.replaceChildren(document.createTextNode('Your message is ready. It has not been sent or published. '),link);
});
for(const field of reviewForm?.querySelectorAll('input,textarea')||[])field.addEventListener('input',()=>field.setCustomValidity(''));
