(() => {
  if (!/^https?:$/.test(location.protocol)) return;
  const films = new Map(), say = (frame, msg) => frame.contentWindow?.postMessage(JSON.stringify(msg), '*'); // player window -> what to do when it fails
  function show(a) {
    const img = a.querySelector('img'), label = a.querySelector('span'), id = new URL(a.href).searchParams.get('v'), box = document.createElement('div'), stage = document.createElement('div'), frame = document.createElement('iframe');
    const r = img.getBoundingClientRect(), below = label.getBoundingClientRect().top >= r.bottom - 2, css = getComputedStyle(img);
    box.className = a.className + ' playing'; frame.title = 'Film: ' + img.alt; frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; frame.allowFullscreen = true; frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = `https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
    stage.style.cssText = `border-radius:${css.borderRadius};overflow:hidden;background:#000 url("${img.currentSrc || img.src}") center/cover`; // the picture stays behind the player until YouTube shows its own
    frame.style.cssText = `display:block;width:100%;aspect-ratio:${r.width}/${r.height};border:0`; frame.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 1100, fill: 'backwards' });
    stage.append(frame); box.append(stage);
    if (below) { const link = a.cloneNode(); link.className = ''; link.target = '_blank'; link.style.cssText = 'display:block;color:inherit;text-decoration:none'; const text = label.cloneNode(true); text.lastChild.textContent = 'Open on YouTube'; link.append(text); box.append(link); } // the line under the picture stays, so nothing on the page moves
    a.replaceWith(box); films.set(frame, () => { films.delete(frame); box.replaceWith(a); });
    frame.addEventListener('load', () => say(frame, { event: 'listening', id, channel: 'widget' }));
    new IntersectionObserver(([s]) => { if (!s.isIntersecting && !document.fullscreenElement) say(frame, { event: 'command', func: 'pauseVideo', args: [] }); }).observe(frame); // it stops when you scroll on
  }
  addEventListener('message', e => {
    if (!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin) || typeof e.data !== 'string' || !e.data.includes('onError')) return;
    for (const [frame, fail] of films) if (frame.contentWindow === e.source) fail();
  });
  /* the player comes when the page stands still, so that no move stutters */
  const inView = new Set(); let rest = 0;
  const still = () => { clearTimeout(rest); rest = setTimeout(() => { for (const a of inView) { near.unobserve(a); inView.delete(a); show(a); } }, 180); };
  const near = new IntersectionObserver(list => { for (const s of list) inView[s.isIntersecting ? 'add' : 'delete'](s.target); still(); }, { threshold: .5 });
  addEventListener('scroll', still, { passive: true });
  for (const a of document.querySelectorAll('a.film')) near.observe(a);

  /* With the mouse on a film the browser gives the wheel to YouTube: the page then rolls freely, past several screens or back to where it was.
     So the first pixels of such a swipe are caught and count as one step, as everywhere else on the page (scroll.js). Until the swipe has ended, the browser may not roll the page itself. */
  const root = document.documentElement; let last = 0, y = scrollY, caught = 0;
  /* Right after a film has appeared, the browser often does not know yet that the mouse is on it. So the page does not ask for the mouse:
     when it stood still on a film and now moves without scroll.js, it is such a swipe. Only at the right edge it is the scroll bar */
  let mx = 0; for (const n of ['pointermove', 'wheel']) addEventListener(n, e => { mx = e.clientX; }, { passive: true, capture: true });
  const foreign = () => !window.__scroll.moving() && mx < innerWidth - 20 && [...films.keys()].some(f => { const r = f.getBoundingClientRect(), m = r.top + r.height / 2; return m > 0 && m < innerHeight; });
  const hold = ms => { clearTimeout(caught); caught = setTimeout(() => { caught = 0; root.style.overflow = root.style.scrollbarGutter = ''; }, ms); };
  addEventListener('scroll', () => {
    const page = window.__scroll, now = performance.now(), stood = now - last > 300, from = y; last = now; y = scrollY;
    if (!stood || caught || !page?.on() || !foreign()) return;
    if (y === from || Math.abs(y - from) > innerHeight * .8) return; // a jump, for example through a link
    const L = page.list(), i = L.findIndex(s => Math.abs(s.y - from) < 2), aim = L[page.index()];
    const goal = Math.abs(aim.y - y) > innerHeight * .5 ? aim : L[i + Math.sign(y - from)]; // the first case: the page is on its way already (Safari tells it about the swipe, too)
    if (i < 0 || !goal) return;
    root.style.overflow = 'hidden'; root.style.scrollbarGutter = 'stable'; hold(900); page.take(Math.sign(y - from)); setTimeout(() => page.to(goal.y, goal), 50);
  }, { passive: true });
  addEventListener('wheel', () => { if (caught) hold(200); }, { passive: true, capture: true });
})();
