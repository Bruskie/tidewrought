{
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Before and after sliders.
  document.querySelectorAll('.slide input').forEach(i =>
    i.addEventListener('input', () => i.parentNode.style.setProperty('--x', i.value + '%')));

  // Long grids start short.
  document.querySelectorAll('[data-first]').forEach(g => {
    const all = [...g.children], first = +g.dataset.first;
    if (all.length <= first) return;
    all.slice(first).forEach(x => x.classList.add('later'));
    const more = document.createElement('button');
    more.type = 'button';
    more.className = 'btn line haul';
    more.textContent = `Show ${all.length - first} more`;
    more.addEventListener('click', () => { open(g); all[first].querySelector('a,button')?.focus(); all[first].focus?.(); });
    g.after(more);
  });
  const open = g => {
    g.querySelectorAll('.later').forEach(x => x.classList.remove('later'));
    if (g.nextElementSibling?.matches('.haul')) g.nextElementSibling.remove();
  };

  // Gallery filters.
  const chips = document.querySelectorAll('[data-show]');
  chips.forEach(c => c.addEventListener('click', () => {
    chips.forEach(o => o.setAttribute('aria-pressed', o === c));
    const want = c.dataset.show;
    if (want) c.closest('main').querySelectorAll('[data-first]').forEach(open);
    c.closest('main').querySelectorAll('.shot').forEach(s => {
      s.hidden = !(want === '' || s.dataset.group === want || (want === 'clip' && s.dataset.clip));
    });
  }));

  // Full-size view with previous and next.
  const box = document.getElementById('box');
  const stage = box.querySelector('.stage');
  const text = box.querySelector('.line p');
  let row = [], at = 0;
  const show = (n, direct = false) => {
    at = (n + row.length) % row.length;
    const d = row[at].dataset;
    const m = document.createElement(d.clip ? 'video' : 'img');
    if (d.clip) Object.assign(m, { muted: true, playsInline: true, controls: true, autoplay: !still && !d.full.endsWith('/bolt') && direct, poster: d.full + '.webp', src: d.full + '.mp4' });
    else Object.assign(m, { src: d.full + '.webp', alt: d.title });
    if (d.clip) m.setAttribute('aria-label', d.title);
    stage.replaceChildren(m);
    const badge = row[at].querySelector('.render-status');
    if (badge) stage.append(badge.cloneNode(true));
    const b = document.createElement('b');
    b.textContent = d.title;
    text.replaceChildren(b, ` ${d.note ? d.note + ' ' : ''}${d.date}`);
    box.querySelectorAll('[data-go="1"],[data-go="-1"]').forEach(x => { x.hidden = row.length < 2; });
  };
  document.addEventListener('click', e => {
    const s = e.target.closest('[data-full]');
    if (s) {
      row = s.matches('.shot') ? [...document.querySelectorAll('.shot')].filter(x => x.offsetParent) : [s];
      show(row.indexOf(s), true);
      box.showModal();
      box.querySelector('[data-go="0"]').focus();
    }
    const go = e.target.closest('[data-go]');
    if (go) +go.dataset.go ? show(at + +go.dataset.go) : box.close();
    if (e.target === box) box.close();
  });
  box.addEventListener('keydown', e => {
    if (e.target.matches('video')) return;
    if (e.key === 'ArrowRight') show(at + 1);
    if (e.key === 'ArrowLeft') show(at - 1);
  });
  box.addEventListener('close', () => stage.replaceChildren());

  // Shipyard and the compact hull selector on the home page.
  document.querySelectorAll('.helm').forEach(yard => {
    const hulls = [...yard.querySelectorAll('[data-hull]')];
    const model = yard.querySelector('.model');
    const status = yard.querySelector('.load-error');
    const link = yard.querySelector('.outfit');
    const angles = yard.querySelectorAll('[data-view]');
    let active = hulls[0];
    let stern = false;
    angles.forEach(angle => angle.addEventListener('click', () => {
      stern = angle.dataset.view === 'stern';
      angles.forEach(a => a.setAttribute('aria-pressed', a === angle));
      select(active);
    }));
    function select(button) {
      active = button;
      const hull = button.dataset.hull;
      const paint = yard.querySelector('[name="finish"]:checked');
      const finish = paint?.nextElementSibling.textContent.trim() || 'Navy and gold';
      const caption = button.textContent.trim() + ' · ' + finish;
      hulls.forEach(b => b.setAttribute('aria-pressed', b === button));
      yard.querySelectorAll('[data-spec]').forEach(s => s.hidden = s.dataset.spec !== hull);
      if (link) link.hash = hull;
      status.textContent = '';
      model.alt = caption + (stern ? ', stern view' : ', bow view');
      const src = yard.dataset.fleet + hull + (stern ? '-aft-' : '-') + (paint?.value || '3') + '.webp';
      if (model.getAttribute('src') !== src) model.src = src;
      yard.querySelector('figcaption span').textContent = caption;
    }
    model.addEventListener('error', () => status.textContent = 'Portrait unavailable. Try another finish.');
    hulls.forEach(b => b.addEventListener('click', () => {
      select(b);
      if (!link) history.replaceState(null, '', '#' + active.dataset.hull);
    }));
    yard.addEventListener('change', () => select(active));
    const fromHash = () => select(hulls.find(b => b.id === location.hash.slice(1)) || active);
    if (!link) {
      fromHash();
      addEventListener('hashchange', fromHash);
      // The browser can restore radio values after pageshow on Back.
      addEventListener('pageshow', () => setTimeout(fromHash, 0));
    }
  });
}
