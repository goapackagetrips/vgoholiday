const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export function reviewsContent(config){
  const whatsapp=`https://wa.me/${config.phone}?text=${encodeURIComponent('Hi Goa Stay & Trips! I would like to share feedback about my experience.')}`;
  return `<section class="page-heading container"><p class="eyebrow">YOUR EXPERIENCE MATTERS</p><h1>Customer <em>reviews.</em></h1><p class="lead">Tell us about your stay, activity or holiday arrangements. We welcome honest feedback, including what we could do better.</p></section>
  <section class="container reviews-layout"><div class="review-panel"><h2>Share your experience</h2><p>Prepare your feedback here, then send it to us in WhatsApp. Sending is your choice; completing this form does not publish a review.</p>
  <form id="review-feedback" class="review-form">
  <label>Display name<input name="displayName" maxlength="60" autocomplete="nickname" required placeholder="First name or initials"></label>
  <label>Your experience<select name="experience" required><option value="">Choose a service</option><option>Hotel or apartment enquiry</option><option>Holiday package</option><option>Sightseeing or activity</option><option>Cruise or yacht</option><option>Other service</option></select></label>
  <label>Your rating<select name="rating" required><option value="">Choose a rating</option><option value="1">1 / 5 — Very dissatisfied</option><option value="2">2 / 5 — Dissatisfied</option><option value="3">3 / 5 — Neither satisfied nor dissatisfied</option><option value="4">4 / 5 — Satisfied</option><option value="5">5 / 5 — Very satisfied</option></select></label>
  <label>Your feedback<textarea name="feedback" rows="5" minlength="10" maxlength="2000" required placeholder="What went well? What could we improve?"></textarea></label>
  <p class="small">Please leave out phone numbers, booking references, payment details and other private information.</p>
  <label class="review-consent"><input type="checkbox" name="publishConsent"><span>You may publish my feedback and display name on this website after checking it. Leave unchecked to keep this as private feedback.</span></label>
  <button type="submit" class="button">Prepare WhatsApp feedback ↗</button><p class="review-status" role="status" aria-live="polite"></p>
  <noscript><p>This form needs JavaScript to prepare a message. <a class="text-link" href="${esc(whatsapp)}">Share feedback directly on WhatsApp ↗</a>. Tell us whether it may be published.</p></noscript>
  </form><p class="small">Feedback is shared only when you send the message in WhatsApp. Read our <a class="text-link" href="privacy.html#customer-feedback">feedback privacy information</a>.</p></div>
  <aside class="review-panel review-explainer"><p class="eyebrow">HONEST WORDS, REAL EXPERIENCES</p><h2>Published customer feedback</h2><p>No customer reviews have been published here yet. Be among the first to share your experience.</p><h3>How publication works</h3><p>Our team checks that feedback relates to a genuine experience and has permission to be published. Private information, spam and abusive content are excluded. Positive and negative feedback follow the same rules. Publication is not automatic.</p><p>We do not offer rewards for positive reviews. Sending feedback does not guarantee publication. You can contact us to correct or remove feedback you have shared.</p><a class="text-link" href="contact.html">Contact us about your feedback ↗</a></aside></section>`;
}
