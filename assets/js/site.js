{
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Clips load and play only while they are on screen.
  const eye = new IntersectionObserver(list => {
    for (const { target: v, isIntersecting } of list) {
      if (!isIntersecting) { v.pause(); continue; }
      if (!v.src) v.src = v.dataset.src;
      v.play().catch(() => {});
    }
  }, { rootMargin: '80px' });
  if (!still) document.querySelectorAll('video.loop').forEach(v => eye.observe(v));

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
  const show = n => {
    at = (n + row.length) % row.length;
    const d = row[at].dataset;
    const m = document.createElement(d.clip ? 'video' : 'img');
    if (d.clip) Object.assign(m, { muted: true, loop: true, playsInline: true, controls: true, autoplay: !still, poster: d.full + '.webp', src: d.full + '.mp4' });
    else Object.assign(m, { src: d.full + '.webp', alt: d.title });
    stage.replaceChildren(m);
    const b = document.createElement('b');
    b.textContent = d.title;
    text.replaceChildren(b, ` ${d.note ? d.note + ' ' : ''}${d.date}`);
    box.querySelectorAll('[data-go="1"],[data-go="-1"]').forEach(x => { x.hidden = row.length < 2; });
  };
  document.addEventListener('click', e => {
    const s = e.target.closest('[data-full]');
    if (s) {
      row = s.matches('.shot') ? [...document.querySelectorAll('.shot')].filter(x => x.offsetParent) : [s];
      show(row.indexOf(s));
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

  // Choose which foe to look at on the home page.
  const picks = document.querySelectorAll('[data-hunt]');
  picks.forEach(p => p.addEventListener('click', () => {
    picks.forEach(o => {
      o.setAttribute('aria-pressed', o === p);
      document.getElementById('hunt-' + o.dataset.hunt).hidden = o !== p;
    });
  }));

  // The shipyard: one picture for each hull and paint.
  document.querySelectorAll('.yard').forEach(yard => {
    const berth = yard.querySelector('.berth');
    const pick = name => yard.querySelector(`[name=${name}]:checked`);
    yard.addEventListener('change', () => {
      const hull = pick('hull'), paint = pick('paint');
      const next = new Image();
      yard.next = next;
      next.onload = () => {
        if (yard.next !== next) return;
        berth.src = next.src;
        berth.alt = [hull, paint].map(x => x.closest('label').querySelector('b').textContent).join(', ');
      };
      next.src = `${yard.dataset.path}${hull.value}_${paint.value}.webp`;
    });
  });

  // The header turns solid once the page moves.
  const top = document.querySelector('.top');
  const solid = () => top.classList.toggle('solid', scrollY > 30);
  addEventListener('scroll', solid, { passive: true });
  solid();
}
