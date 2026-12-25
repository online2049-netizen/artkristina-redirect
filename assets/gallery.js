(() => {
  const box = document.querySelector('#lightbox');
  if (!box || typeof box.showModal !== 'function') return;
  const image = box.querySelector('.lightbox-image');
  const name = box.querySelector('.lightbox-title');
  const caption = box.querySelector('.lightbox-text');
  const counter = box.querySelector('.lightbox-counter');
  const closeButton = box.querySelector('.lightbox-close');
  const prev = box.querySelector('.lightbox-prev');
  const next = box.querySelector('.lightbox-next');
  const stage = box.querySelector('.lightbox-image-wrap');
  let group = [], position = 0, trigger = null, savedOverflow = '', startX = null, startY = null;
  function show(index) {
    position = (index + group.length) % group.length;
    const link = group[position], thumb = link.querySelector('img');
    image.className = 'lightbox-image ' + (thumb.dataset.tone || '');
    image.src = link.href;
    image.alt = thumb.alt;
    caption.textContent = thumb.alt;
    counter.textContent = (position + 1) + ' / ' + group.length;
    prev.hidden = next.hidden = group.length < 2;
    if (group.length > 1) {
      const preload = new Image();
      preload.src = group[(position + 1) % group.length].href;
    }
  }
  document.querySelectorAll('[data-gallery]').forEach(gallery => {
    const links = Array.from(gallery.querySelectorAll('a[href]'));
    links.forEach((link, index) => link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      group = links;
      trigger = link;
      name.textContent = gallery.dataset.gallery;
      show(index);
      savedOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      box.showModal();
      closeButton.focus();
    }));
  });
  closeButton.addEventListener('click', () => box.close());
  prev.addEventListener('click', () => show(position - 1));
  next.addEventListener('click', () => show(position + 1));
  box.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(position + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  box.addEventListener('close', () => {
    document.body.style.overflow = savedOverflow;
    image.removeAttribute('src');
    if (trigger) trigger.focus({preventScroll:true});
  });
  stage.addEventListener('touchstart', event => {
    if (event.touches.length !== 1) {startX = startY = null;return;}
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
  }, {passive:true});
  stage.addEventListener('touchend', event => {
    if (startX === null || !event.changedTouches.length) return;
    const dx = event.changedTouches[0].clientX - startX;
    const dy = event.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.25) show(position + (dx < 0 ? 1 : -1));
    startX = startY = null;
  }, {passive:true});
  stage.addEventListener('touchcancel', () => {startX = startY = null;}, {passive:true});
})();
