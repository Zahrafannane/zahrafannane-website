(() => {
  const publication = 'https://zahrafannane.beehiiv.com/products/';
  const gifts = {
    rewire: {
      title: 'Get five free Rewire Deck cards.',
      heading: 'Five free <em>Rewire Deck cards.</em>',
      description: 'Catch a thought that keeps getting the last word. Try one card from each of the five categories, with a printable PDF and wallpapers for your phone and computer.',
      member: 'Claim my five Rewire cards',
      slug: 'five-free-rewire-deck-cards'
    },
    affirmations: {
      title: 'Get five free affirmation cards.',
      heading: 'Five free <em>affirmation cards.</em>',
      description: 'Give one belief you want to live by a place on your phone. Each time you see it, picture yourself making a choice from that belief. Rehearsing that moment makes it easier to recognize an opportunity to live it. Join The Inner Edit for five printable cards and matching wallpapers.',
      member: 'Claim my five affirmations',
      slug: 'five-free-affirmation-cards-and-wallpapers'
    },
    calendar: {
      title: 'Get the free 2027 Vision Board Calendar.',
      heading: 'Your free <em>Vision Board Calendar.</em>',
      description: 'Make a little room this month for something you look forward to. Get the 2027 fillable calendar in US Letter and A4, with an affirmation and a reflection question each month. Your download also includes The Self-Trust File.',
      member: 'Claim my calendar',
      slug: '2027-vision-board-calendar'
    },
    journal: {
      title: 'Get the free Self-Trust File.',
      heading: 'Your free <em>Self-Trust File.</em>',
      description: 'Give yourself a little credit at the end of the day. Three short prompts each night for seven nights help you notice the moments you trusted yourself. Your download also includes the 2027 Vision Board Calendar.',
      member: 'Claim my journal',
      slug: '2027-vision-board-calendar'
    }
  };
  const dedicatedGift = document.querySelector('[data-gift]')?.dataset.gift;
  const key = dedicatedGift || new URLSearchParams(location.search).get('gift') || 'rewire';
  if (key === 'affirmations' && !dedicatedGift) {
    location.replace('/free-affirmations.html');
    return;
  }
  const selected = Object.hasOwn(gifts, key) ? gifts[key] : gifts.rewire;
  document.title = selected.title + ' | Zahra Fannane';
  document.getElementById('title').innerHTML = selected.heading;
  document.getElementById('gift-description').textContent = selected.description;
  const claim = document.getElementById('gift-claim');
  claim.href = publication + selected.slug;
  claim.textContent = selected.member;
  // Beehiiv authorizes the file on its own domain, including for returning readers.
  // Only the choice of gift is remembered for the legacy form's redirect.
  try { sessionStorage.setItem('inner-edit-gift', Object.hasOwn(gifts, key) ? key : 'rewire'); } catch {}
  const frame = document.querySelector('.signup-frame');
  const holder = frame.parentElement;
  const origin = new URL(frame.src).origin;
  function fitForm() {
    const width = holder.clientWidth;
    if (!width) return;
    const natural = Math.max(400, width);
    const scale = width / natural;
    frame.style.width = natural + 'px';
    frame.style.height = '390px';
    frame.style.transform = 'scale(' + scale + ')';
    holder.style.height = Math.ceil(390 * scale) + 'px';
  }
  fitForm();
  if ('ResizeObserver' in window) new ResizeObserver(fitForm).observe(holder);
  else window.addEventListener('resize', fitForm);
  window.addEventListener('message', event => {
    if (event.source !== frame.contentWindow || event.origin !== origin || event.data?.type !== 'beehiiv:success-toast') return;
    const template = event.data.payload?.templateString;
    if (typeof template !== 'string') return;
    const toast = new DOMParser().parseFromString(template, 'text/html').getElementById('beehiiv-toast');
    if (toast && toast.textContent.trim()) location.assign(claim.href);
  });
})();
