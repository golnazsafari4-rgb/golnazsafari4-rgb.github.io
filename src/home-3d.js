import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import families from '../assets/home-3d/family-prompts.jpg';
import kinderlink from '../assets/home-3d/kinderlink.jpg';
import yara from '../assets/home-3d/yara.jpg';
import pillendar from '../assets/home-3d/pillendar.jpg';
import embodied from '../assets/home-3d/embodied-shopping.jpg';
import taskrabbite from '../assets/home-3d/taskrabbite.jpg';
import zaya from '../assets/home-3d/zaya.jpg';
import vibra from '../assets/home-3d/vibra-vision.jpg';

gsap.registerPlugin(ScrollTrigger, SplitText);
const covers = [families, yara, pillendar, embodied, kinderlink, taskrabbite, zaya, vibra]; // same order as the page
const $ = s => document.querySelector(s);
const { clamp, interpolate: mix } = gsap.utils;
const smooth = (a, b, x) => { const t = clamp(0, 1, (x - a) / (b - a)); return t * t * (3 - 2 * t); };

// Without WebGL, or with reduced motion, the page stays as plain HTML with images.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) start().catch(e => console.warn('3D scene unavailable:', e));

async function start() {
  const renderer = new THREE.WebGLRenderer({ canvas: $('#scene'), antialias: true, alpha: true });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  const DIST = 12;
  camera.position.z = DIST;
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
  const key = new THREE.DirectionalLight(0xfff2dd, 2.5);
  key.position.set(4, 6, 6);
  scene.add(key);

  /* ---------- Cage. Replace buildCage() to use a Blender model: keep the same returned parts. ---------- */
  const cage = buildCage();
  scene.add(cage.root);

  /* ---------- Project cards ---------- */
  const loader = new THREE.TextureLoader();
  const textures = await Promise.all(covers.map(src => loader.loadAsync(src)));
  const slots = [...document.querySelectorAll('.slot')];
  const cardGeo = new THREE.PlaneGeometry(1, 1 / 1.45, 24, 12);
  const cards = textures.map((map, i) => {
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
    const mesh = new THREE.Mesh(cardGeo, new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      uniforms: { map: { value: map }, ratio: { value: map.image.width / map.image.height }, bend: { value: 0 } },
      vertexShader: `varying vec2 vUv; uniform float bend;
        void main(){ vUv=uv; vec3 p=position; p.z+=bend*(0.25-uv.x*(1.0-uv.x)*1.0)*-1.0;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0); }`,
      fragmentShader: `varying vec2 vUv; uniform sampler2D map; uniform float ratio;
        void main(){
          vec2 q=abs((vUv-0.5)*vec2(1.45,1.0))-vec2(0.725,0.5)+0.04;
          if(length(max(q,0.0))>0.04) discard;
          vec2 uv=vUv; if(!gl_FrontFacing) uv.x=1.0-uv.x; float r=1.45/ratio;
          if(r<1.0) uv.x=(uv.x-0.5)*r+0.5; else uv.y=(uv.y-0.5)/r+0.5;
          gl_FragColor=texture2D(map,uv);
          #include <colorspace_fragment>
        }`
    }));
    scene.add(mesh);
    const card = { mesh, slot: slots[i], hover: 0, over: false };
    slots[i].addEventListener('pointerenter', () => { card.over = true; });
    slots[i].addEventListener('pointerleave', () => { card.over = false; });
    return card;
  });

  /* ---------- Page <-> world: anything in the DOM can be tracked in 3D ---------- */
  let vw, vh, W, H;
  function resize() {
    vw = document.documentElement.clientWidth; vh = innerHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(vw, vh, false);
    camera.aspect = vw / vh; camera.updateProjectionMatrix();
    H = 2 * DIST * Math.tan(THREE.MathUtils.degToRad(16)); W = H * camera.aspect;
  }
  resize();
  addEventListener('resize', resize);
  const place = el => {
    const r = el.getBoundingClientRect();
    return { x: ((r.left + r.width / 2) / vw - 0.5) * W, y: (0.5 - (r.top + r.height / 2) / vh) * H, w: r.width / vw * W, h: r.height / vh * H, top: r.top };
  };

  /* ---------- Scroll story ---------- */
  const story = { lift: 0, open: 0, fly: 0 };
  gsap.set('.stage h2', { autoAlpha: 0 });
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.release', start: 'top 45%', end: 'bottom bottom', scrub: 0.6 } })
    .to(story, { lift: 1, duration: 1.1, ease: 'power2.in' }, 0.35)
    .to(story, { open: 1, duration: 1.6 }, 0.8)
    .to(story, { fly: 1, duration: 1.5 }, 1.3)
    .fromTo('.stage h2', { autoAlpha: 0, yPercent: 30 }, { autoAlpha: 1, yPercent: 0, duration: 0.7, ease: 'power2.out' }, 2)
    .to({}, { duration: 0.4 });

  document.fonts.ready.then(() => {
    SplitText.create('h1', { type: 'words,lines', mask: 'lines', linesClass: 'split-line', autoSplit: true,
      onSplit: s => gsap.from(s.words, { yPercent: 110, duration: 1.1, stagger: 0.07, ease: 'power4.out' }) });
  });
  for (const el of document.querySelectorAll('.project .copy, .contact-copy'))
    gsap.from(el.children, { y: 50, autoAlpha: 0, stagger: 0.08, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 78%' } });

  /* ---------- Pointer: drag spins the cage, brushing a bar plucks it ---------- */
  const pointer = new THREE.Vector2(9, 9), look = new THREE.Vector2(), ray = new THREE.Raycaster();
  let moved = false, dragging = false, lastX = 0, spin = 0, spinV = 0;
  addEventListener('pointermove', e => {
    pointer.set(e.clientX / vw * 2 - 1, 1 - e.clientY / vh * 2); moved = true;
    if (dragging) { spinV = (e.clientX - lastX) * 0.007; spin += spinV; lastX = e.clientX; }
  }, { passive: true });
  for (const el of document.querySelectorAll('[data-drag]'))
    el.addEventListener('pointerdown', e => { dragging = true; lastX = e.clientX; el.setPointerCapture(e.pointerId); });
  for (const t of ['pointerup', 'pointercancel']) addEventListener(t, () => { dragging = false; });

  /* ---------- Frame ---------- */
  const heroEl = $('.hero-anchor'), stageEl = $('.stage-anchor'), stageBox = $('.stage'), endEl = $('.contact-anchor'), releaseEl = $('.release');
  const a = new THREE.Vector3(), e1 = new THREE.Euler(), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), qc = new THREE.Quaternion();
  let lastScroll = scrollY, vel = 0;

  function frame(time, deltaMs) {
    const dt = Math.min(deltaMs / 1000, 0.05);
    vel += ((scrollY - lastScroll) / vh - vel) * 0.15; lastScroll = scrollY;
    if (pointer.x < 5) look.lerp(pointer, 0.05);
    if (!dragging) { spinV *= 0.95; spin += spinV + dt * 0.14; }

    // Cage follows hero -> stage -> contact
    const end = place(endEl), stage = place(stageEl), box = place(stageBox);
    const atEnd = end.top < vh * 1.3;
    const arrive = smooth(vh, 0, releaseEl.getBoundingClientRect().top);
    const hero = place(heroEl);
    const p = atEnd ? end : { x: mix(hero.x, stage.x, arrive), y: mix(hero.y, stage.y, arrive), w: mix(hero.w, stage.w, arrive), h: mix(hero.h, stage.h, arrive) };
    const open = atEnd ? 1 : story.open, lift = atEnd ? 1 : story.lift;
    const s = atEnd ? Math.min(p.h / 3.2, p.w / 6.6) : Math.min(p.h / 3.5, p.w / 2.3) * mix(1, 0.85, open);
    cage.root.scale.setScalar(s);
    cage.root.position.set(p.x, p.y - 1.25 * s - (atEnd ? 0 : open * H * 0.13), 0);
    cage.root.rotation.set(0.16 + open * 0.22 - look.y * 0.08, spin + look.x * 0.25, 0);
    cage.root.visible = Math.abs(p.y) < H * 1.4;
    cage.cap.position.y = lift * lift * 6;
    cage.cap.visible = lift < 0.99;
    cage.band.position.y = mix(cage.bandY, 0.06, smooth(0.1, 0.8, lift));

    if (moved && cage.root.visible) {
      moved = false; ray.setFromCamera(pointer, camera);
      const hit = ray.intersectObjects(cage.bars.map(b => b.mesh), false)[0];
      if (hit) { const b = cage.bars.find(b => b.mesh === hit.object); if (Math.abs(b.v) < 0.5) b.v += 1.6; }
    }
    cage.bars.forEach((b, i) => {
      b.v += (-260 * b.o - 3.2 * b.v) * dt; b.o += b.v * dt;
      const t = smooth(0, 0.55, open - (i * 7 % cage.bars.length) / cage.bars.length * 0.45);
      b.pivot.rotation.z = -(t * 1.42 + b.o);
    });
    cage.root.updateMatrixWorld();

    // Cards: orbit in the cage -> fly out around the title -> settle in their sections
    const settle = -box.top / vh;
    cards.forEach((c, i) => {
      const m = c.mesh, th = i / cards.length * Math.PI * 2, slot = place(c.slot);
      const fly = smooth(i * 0.06, 0.7 + i * 0.06, story.fly), land = smooth(0.02 + i * 0.02, 0.75, settle);
      a.set(Math.cos(th) * 0.42, 0.42 + (i % 3) * 0.52 + Math.sin(time * 0.9 + i * 2) * 0.05, Math.sin(th) * 0.42).applyMatrix4(cage.root.matrixWorld);
      qa.setFromEuler(e1.set(0.05, Math.sin(spin - th) * 0.7, Math.sin(time + i) * 0.06));
      let width = 0.74 * s;

      const narrow = vw < 800; // on phones the ring sways instead of turning, so the title stays clear
      const ring = narrow ? th + Math.PI / cards.length + Math.sin(time * 0.5) * 0.04 : th + 0.35 + time * 0.06;
      const rx = Math.cos(ring) * W * (narrow ? 0.26 : 0.32), ry = Math.sin(ring) * H * (narrow ? 0.3 : 0.31) + (0.5 - (box.top + vh / 2) / vh) * H, rz = 2 + Math.sin(ring * 2) * 0.4;
      const arc = Math.sin(fly * Math.PI);
      a.set(mix(a.x, rx, fly), mix(a.y, ry, fly) + arc * H * 0.12, mix(a.z, rz, fly) + arc * 2.2);
      qb.setFromEuler(e1.set(look.y * -0.2, look.x * 0.3 - Math.cos(ring) * 0.35 + (1 - fly) * 2, Math.sin(ring * 1.3) * 0.12));
      qa.slerp(qb, fly);
      width = mix(width, narrow ? W * 0.3 : Math.min(W * 0.15, H * 0.29), fly);

      c.hover += ((c.over ? 1 : 0) - c.hover) * 0.1;
      a.set(mix(a.x, slot.x, land), mix(a.y, slot.y, land), mix(a.z, 0, land) + c.hover * land * 0.35);
      qc.setFromEuler(e1.set(clamp(-0.5, 0.5, -slot.y / H * 0.5) - pointer.y * c.hover * 0.14, pointer.x * c.hover * 0.22, 0));
      qa.slerp(qc, land);
      m.position.copy(a); m.quaternion.copy(qa); m.scale.setScalar(mix(width, slot.w, land));
      m.material.uniforms.bend.value = mix(0.25, clamp(-0.6, 0.6, vel * 5), land);
      m.visible = Math.abs(a.y) < H * 1.2;
    });
    renderer.render(scene, camera);
  }
  gsap.ticker.add(frame);
  document.documentElement.classList.add('webgl');
  ScrollTrigger.refresh();
}

function buildCage() {
  const root = new THREE.Group(), cap = new THREE.Group(), band = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({ color: 0x2f1a45, metalness: 0.85, roughness: 0.28, envMapIntensity: 1.2 });
  const add = (parent, geo, y = 0, flat = false) => {
    const m = new THREE.Mesh(geo, metal); m.position.y = y; if (flat) m.rotation.x = Math.PI / 2; parent.add(m); return m;
  };
  const N = 22, bandY = 1.45;
  add(root, new THREE.CylinderGeometry(1.04, 1.1, 0.09, 72), -0.05);
  add(root, new THREE.TorusGeometry(1.06, 0.035, 12, 96), 0.02, true);
  add(band, new THREE.TorusGeometry(1.01, 0.022, 10, 96), 0, true);
  // Cap, hanging ring and swing leave together
  add(cap, new THREE.SphereGeometry(0.12, 32, 16), 2.46);
  add(cap, new THREE.TorusGeometry(0.13, 0.022, 10, 40), 2.7);
  // One curve per bar: straight side, then dome. It hinges at the floor.
  const pts = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0.5, 0), new THREE.Vector3(0, 1, 0)];
  for (let i = 0; i <= 8; i++) { const t = i / 8 * Math.PI / 2; pts.push(new THREE.Vector3(-1 + Math.cos(t) * 0.95 + 0.05, 1.45 + Math.sin(t), 0)); }
  const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.016, 7);
  const bars = Array.from({ length: N }, (_, i) => {
    const arm = new THREE.Group(), pivot = new THREE.Group(), mesh = new THREE.Mesh(geo, metal);
    arm.rotation.y = i / N * Math.PI * 2; pivot.position.x = 1; pivot.add(mesh); arm.add(pivot); root.add(arm);
    return { pivot, mesh, o: 0, v: 0 };
  });
  root.add(cap, band);
  return { root, cap, band, bandY, bars };
}
