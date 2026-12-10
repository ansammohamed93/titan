import { useEffect, useRef } from 'react';
import './light-hero.css';

export default function LightHero({ site, dark, rtl, children }) {
  const section = useRef(null);
  const sticky = useRef(null);
  const art = useRef(null);
  const canvas = useRef(null);
  const rtlRef = useRef(rtl);
  rtlRef.current = rtl;

  useEffect(() => {
    const el = section.current;
    const panel = sticky.current;
    const host = art.current;
    const surface = canvas.current;
    const header = document.querySelector('header');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const capture = new URLSearchParams(location.search).has('cap');
    let active = true, visible = false, frame = 0, clock = 0, last = 0, scene, observer;
    const measure = () => {
      const height = header?.offsetHeight ?? 0;
      el.style.setProperty('--lh-head', `${height}px`);
      scene?.setSize(host.clientWidth, host.clientHeight);
    };
    const progress = () => {
      const lead = parseFloat(getComputedStyle(el).getPropertyValue('--lh-head')) || 0;
      const span = el.offsetHeight - panel.offsetHeight;
      return span > 1 ? Math.min(1, Math.max(0, (lead - el.getBoundingClientRect().top) / span)) : 0;
    };
    const draw = (dt, p) => {
      scene.setMirror(rtlRef.current);
      scene.setProgress(p);
      scene.render(dt);
    };
    const tick = (now) => {
      frame = 0;
      if (!visible || document.hidden) { last = 0; return; }
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      clock += dt;
      scene.setForcedIntro(clock);
      draw(dt, progress());
      frame = requestAnimationFrame(tick);
    };
    const redraw = () => {
      if (!scene) return;
      if (reduce) draw(0.02, 1);
      else if (!capture && visible && !frame) frame = requestAnimationFrame(tick);
    };
    const sizing = new ResizeObserver(() => { measure(); redraw(); });
    sizing.observe(host);
    if (header) sizing.observe(header);
    measure();

    Promise.all([import('./lightScene.js'), site.loadObject()]).then(([{ createLightScene }, { createObject }]) => {
      if (!active) return;
      scene = createLightScene(surface, { ...(dark ? site.dark : site.light), createObject });
      if (reduce || progress() > 0.05) clock = site.light.introSeconds;
      measure();
      if (capture || reduce) scene.setForcedClock(0);
      scene.setForcedIntro(capture || reduce ? site.light.introSeconds : clock);
      draw(0.02, reduce ? 1 : progress());
      surface.classList.add('is-ready');
      if (capture) {
        window.__heroSetProgress = (p, intro, time) => {
          scene.setForcedIntro(intro);
          scene.setForcedClock(time);
          draw(0.02, p);
        };
      } else if (!reduce) {
        observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; redraw(); });
        observer.observe(host);
      }
    }).catch((error) => {
      if (capture) console.error(error);
      surface.classList.remove('is-ready');
      el.classList.add('lh--static');
    });
    document.addEventListener('visibilitychange', redraw);
    return () => {
      active = false;
      surface.classList.remove('is-ready');
      if (frame) cancelAnimationFrame(frame);
      if (capture) delete window.__heroSetProgress;
      sizing.disconnect();
      observer?.disconnect();
      scene?.dispose();
      document.removeEventListener('visibilitychange', redraw);
    };
  }, [dark, site]);

  return (
    <section className={`lh lh--${site.light.id}`} ref={section}>
      <div className="lh__sticky" ref={sticky}>
        <div className="lh__copy">{children}</div>
        <div className="lh__art" ref={art} aria-hidden="true">
          <canvas className="lh__canvas" ref={canvas} />
        </div>
      </div>
    </section>
  );
}
