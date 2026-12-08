/**
 * D3X motion (Variant A spec).
 * - Easing cubic-bezier(.22,1,.36,1) throughout.
 * - Merge graph draws left to right (1.4s, grow line 200ms behind), commit dots pop (80ms stagger), merge node fills last.
 * - Headlines rise behind a mask (900ms, 90ms stagger).
 * - Terminals type once at 28ms/char; output fades in.
 * - Imagery parallax 0.1x, max 60px.
 * - Page transition: hairline in the path colour wipes across; next title rises.
 * - Reduced motion: none of the above; content fades in over 300ms.
 * Content is fully rendered in HTML; this file only enhances it.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';

const root = document.documentElement;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Menu: close on Escape / link click (works without JS via <details>) ---------- */
document.querySelectorAll<HTMLDetailsElement>('[data-menu]').forEach((menu) => {
  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary')?.focus();
    }
  });
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => (menu.open = false)));
  document.addEventListener('click', (e) => {
    if (menu.open && !menu.contains(e.target as Node)) menu.open = false;
  });
});

if (reduced || !root.classList.contains('motion')) {
  // Reduced motion: a plain 300ms fade for the main content, nothing else.
  if (reduced) {
    const main = document.getElementById('main');
    main?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease-out' });
  }
} else {
  gsap.registerPlugin(ScrollTrigger, CustomEase);
  CustomEase.create('d3x', 'M0,0 C0.22,1 0.36,1 1,1');
  gsap.defaults({ ease: 'd3x' });
  root.classList.add('motion-ready');

  const wipe = document.querySelector<HTMLElement>('.wipe');

  /* ---------- Incoming page: hairline leaves to the right ---------- */
  if (wipe && sessionStorage.getItem('d3x-wipe') === '1') {
    sessionStorage.removeItem('d3x-wipe');
    gsap.fromTo(wipe, { scaleX: 1, transformOrigin: 'right center' }, { scaleX: 0, duration: 0.6, delay: 0.05 });
  }

  /* ---------- Headlines ---------- */
  const rises = gsap.utils.toArray<HTMLElement>('[data-rise]');
  rises.forEach((el) => {
    const lines = el.querySelectorAll('.li');
    if (el.closest('[data-hero]')) return; // hero titles rise via CSS (see global.css)
    const tween = { y: 0, yPercent: 0, duration: 0.9, stagger: 0.09 };
    gsap.fromTo(lines, { yPercent: 105 }, { ...tween, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });

  /* ---------- Fades ---------- */
  gsap.utils.toArray<HTMLElement>('[data-fade]').forEach((el) => {
    if (el.closest('[data-hero]')) return; // hero fades run via CSS
    gsap.fromTo(el, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.9, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });

  /* ---------- Merge graphs (stroke draw) ---------- */
  gsap.utils.toArray<SVGSVGElement>('[data-draw]').forEach((svg) => {
    const paths = Array.from(svg.querySelectorAll<SVGPathElement>('path.draw'));
    const commits = svg.querySelectorAll<SVGCircleElement>('circle.c');
    const node = svg.querySelector<SVGCircleElement>('circle.node');
    paths.forEach((p) => {
      const len = Math.ceil(p.getTotalLength()) + 2;
      p.style.setProperty('--len', String(len));
      p.style.strokeDasharray = String(len);
      p.style.strokeDashoffset = String(len);
    });
    const inHero = svg.closest('[data-hero]');
    const tl = gsap.timeline({
      delay: inHero ? 0.35 : 0,
      scrollTrigger: inHero ? undefined : { trigger: svg, start: 'top 85%', once: true },
    });
    const main = paths.filter((p) => !p.classList.contains('trunk'));
    const trunk = paths.filter((p) => p.classList.contains('trunk'));
    main.forEach((p, i) => tl.to(p, { strokeDashoffset: 0, duration: 1.4 }, i * 0.2));
    if (commits.length) tl.fromTo(commits, { opacity: 0, scale: 0, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.4, stagger: 0.08 }, 0.3);
    if (trunk.length) tl.to(trunk, { strokeDashoffset: 0, duration: 0.9 }, '>-0.3');
    if (node) tl.fromTo(node, { attr: { fill: '#0B0B0A' } }, { attr: { fill: '#ECE7DE' }, duration: 0.5 }, '>-0.6');
    svg.querySelectorAll('[data-label]').forEach((l, i) =>
      tl.fromTo(l, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.9 + i * 0.12));
  });
  // HTML labels next to the hero graph
  const heroLabels = document.querySelectorAll('[data-hero] .ml');
  if (heroLabels.length) gsap.fromTo(heroLabels, { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.7, stagger: 0.12, delay: 1.3 });

  /* ---------- Process bar: steps as commits ---------- */
  gsap.utils.toArray<HTMLElement>('.pipe').forEach((pipe) => {
    const bar = pipe.querySelector('.bar');
    const dots = pipe.querySelectorAll('.dot');
    const tl = gsap.timeline({ scrollTrigger: { trigger: pipe, start: 'top 85%', once: true } });
    if (bar) {
      const vertical = (bar as HTMLElement).offsetWidth < 4;
      tl.fromTo(bar, vertical ? { scaleY: 0 } : { scaleX: 0 }, vertical ? { scaleY: 1, duration: 1.4 } : { scaleX: 1, duration: 1.4 });
    }
    if (dots.length) tl.fromTo(dots, { scale: 0 }, { scale: 1, duration: 0.4, stagger: 0.08 }, 0.2);
  });

  /* ---------- Terminals: type once ---------- */
  gsap.utils.toArray<HTMLElement>('[data-term]').forEach((term) => {
    const lines = Array.from(term.querySelectorAll<HTMLElement>('.ln'));
    const prep = lines.map((ln) => {
      const t = ln.querySelector<HTMLElement>('.t');
      if (ln.classList.contains('cmd') && t) {
        const full = t.textContent ?? '';
        t.innerHTML = '';
        const done = document.createElement('span');
        const rest = document.createElement('span');
        rest.style.visibility = 'hidden';
        rest.textContent = full;
        t.append(done, rest);
        ln.style.opacity = '0';
        return { ln, kind: 'cmd' as const, full, done, rest };
      }
      ln.style.opacity = '0';
      return { ln, kind: ln.classList.contains('last') ? ('last' as const) : ('out' as const) };
    });
    let started = false;
    const run = async () => {
      if (started) return;
      started = true;
      const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
      for (const p of prep) {
        if (p.kind === 'cmd') {
          p.ln.style.opacity = '1';
          for (let i = 1; i <= p.full.length; i++) {
            p.done.textContent = p.full.slice(0, i);
            p.rest.textContent = p.full.slice(i);
            await wait(28);
          }
          await wait(160);
        } else {
          gsap.to(p.ln, { opacity: 1, duration: 0.35 });
          await wait(p.kind === 'last' ? 0 : 70);
        }
      }
    };
    ScrollTrigger.create({ trigger: term, start: 'top 80%', once: true, onEnter: run });
  });

  /* ---------- Parallax (0.1x, max 60px) ---------- */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 801px)', () => {
    gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
      const img = el.tagName === 'IMG' ? el : el.querySelector('img');
      if (!img) return;
      const box = (img.closest('[data-parallax-box]') as HTMLElement) ?? img.parentElement!;
      const travel = Math.min(60, box.offsetHeight * 0.1);
      gsap.set(img, { scale: 1 + (travel * 2) / Math.max(box.offsetHeight, 1) });
      gsap.fromTo(img, { y: -travel }, { y: travel, ease: 'none', scrollTrigger: { trigger: box, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  });

  /* ---------- Outgoing page transition ---------- */
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest?.('a') as HTMLAnchorElement | null;
    if (!a || !wipe) return;
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target && a.target !== '_self') return;
    if (a.hasAttribute('download')) return;
    const dest = new URL(a.href, location.href);
    if (dest.origin !== location.origin) return;
    if (dest.pathname === location.pathname && dest.hash) return; // in-page anchor
    if (dest.pathname === location.pathname && dest.search === location.search) return;
    e.preventDefault();
    sessionStorage.setItem('d3x-wipe', '1');
    gsap.fromTo(wipe, { scaleX: 0, transformOrigin: 'left center' }, {
      scaleX: 1, duration: 0.45,
      onComplete: () => { location.href = dest.href; },
    });
  });
  window.addEventListener('pageshow', (e) => {
    if ((e as PageTransitionEvent).persisted && wipe) gsap.set(wipe, { scaleX: 0 });
  });
}
