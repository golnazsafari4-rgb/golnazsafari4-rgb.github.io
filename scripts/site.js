/* Small, local enhancements. No module loader, remote runtime, or server required. */
(() => {
  'use strict';

  const menu = document.getElementById('menu');
  const opener = document.querySelector('.open-menu');

  if (opener && menu) {
    const close = () => {
      if (menu.open) menu.close();
      opener.setAttribute('aria-expanded', 'false');
    };
    opener.addEventListener('click', () => {
      if (menu.open) return close();
      menu.showModal();
      opener.setAttribute('aria-expanded', 'true');
    });
    menu.addEventListener('close', () => opener.setAttribute('aria-expanded', 'false'));
    menu.addEventListener('click', event => {
      if (event.target.closest('a')) close();
      else if (event.target === menu) {
        const rect = menu.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right ||
            event.clientY < rect.top || event.clientY > rect.bottom) close();
      }
    });
    menu.querySelector('form').addEventListener('submit', event => {
      event.preventDefault();
      close();
    });
    window.matchMedia('(min-width: 1200px)').addEventListener('change', close);
    window.addEventListener('pagehide', close);
  }

  // The two research layouts use the same interactive notes and photos.
  for (const group of document.querySelectorAll('.findings')) {
    const items = group.querySelectorAll('.finding');
    const image = group.querySelector('.research-photo');
    function select(item) {
      for (const child of items) child.setAttribute('aria-expanded', String(child === item));
      if (image && image.getAttribute('src') !== item.dataset.photo) {
        image.src = item.dataset.photo;
        image.alt = item.querySelector('p:last-child')?.textContent || '';
      }
    }
    for (const item of items) {
      item.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse' && innerWidth >= 768) select(item);
      });
      item.addEventListener('click', () => select(item));
      item.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          select(item);
        }
      });
    }
  }

  // No YouTube connection until playback is requested. Local files don't send
  // the HTTP referrer required by the embed, so use the public video page there.
  for (const container of document.querySelectorAll('.youtube')) {
    container.addEventListener('click', event => {
      if (event.target.closest('a') || container.classList.contains('playing')) return;
      if (location.protocol === 'file:') {
        container.querySelector('.watch').click();
        return;
      }
      const frame = container.querySelector('iframe');
      const url = new URL(frame.dataset.video);
      url.searchParams.set('autoplay', '1');
      frame.src = url.href;
      container.classList.add('playing');
      frame.focus();
    });
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const videos = document.querySelectorAll('video');
  if (videos.length) {
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        target.muted = true;
        if (isIntersecting && !reduced.matches) {
          target.play().catch(() => { target.controls = true; });
        } else if (!isIntersecting) target.pause();
      }
    });
    for (const video of videos) {
      video.controls = reduced.matches;
      if (reduced.matches) video.preload = 'metadata';
      observer.observe(video);
    }
  }

  const belt = document.querySelector('.tool-belt');
  if (belt) {
    const originals = [...belt.children];
    let motion;
    function startBelt() {
      motion?.cancel();
      belt.querySelectorAll('[aria-hidden]').forEach(copy => copy.remove());
      if (reduced.matches) return;
      for (let i = 0; i < 2; i++) {
        for (const logo of originals) {
          const copy = logo.cloneNode(true);
          copy.removeAttribute('tabindex');
          copy.setAttribute('aria-hidden', 'true');
          belt.append(copy);
        }
      }
      const distance = belt.children[originals.length].offsetLeft;
      motion = belt.animate([
        { transform: 'translateX(0)' },
        { transform: 'translateX(-' + distance + 'px)' }
      ], { duration: distance / 20 * 1000, iterations: Infinity });
    }
    belt.addEventListener('focusin', () => { motion?.pause(); });
    belt.addEventListener('focusout', () => { motion?.play(); });
    window.matchMedia('(max-width: 767.98px)').addEventListener('change', startBelt);
    reduced.addEventListener('change', startBelt);
    startBelt();
  }

  if (reduced.matches) return;

  // Animate each newly visible group once. Content remains visible if scripting is disabled.
  const reveals = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      reveals.unobserve(target);
      target.animate([{ opacity: 0, translate: '0 18px' }, { opacity: 1, translate: '0 0' }],
        { duration: 550, easing: 'cubic-bezier(.2,.7,.25,1)' });
    }
  });
  for (const node of document.querySelectorAll('.reveal, .works h2, .project-list')) {
    if (!node.parentElement.closest('.reveal')) reveals.observe(node);
  }

  // Soft moving triangles behind the portrait and heading.
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.width = 1024;
  canvas.height = 427;
  const context = canvas.getContext('2d');
  if (!context) return;
  hero.prepend(canvas);
  const particles = [
    { x: 190, y: 230, radius: 295, phase: 0, color: 'hsl(29 80% 90%)' },
    { x: 290, y: 180, radius: 244, phase: 2, color: '#fff' },
    { x: 650, y: 250, radius: 330, phase: 4, color: 'hsl(29 80% 90%)' }
  ];
  let frame, previous = -100;
  function draw(time) {
    frame = requestAnimationFrame(draw);
    if (time - previous < 1000 / 30) return;
    previous = time;
    context.fillStyle = '#fff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    for (const p of particles) {
      const t = time * .00024 + p.phase;
      const x = p.x + Math.sin(t) * 290;
      const y = p.y + Math.cos(t) * 210;
      context.fillStyle = p.color;
      context.beginPath();
      context.moveTo(x, y - p.radius);
      context.lineTo(x + p.radius, y + p.radius * .6);
      context.lineTo(x - p.radius, y + p.radius * .6);
      context.closePath();
      context.fill();
    }
  }
  new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting && !reduced.matches) frame = requestAnimationFrame(draw);
  }).observe(hero);
})();
