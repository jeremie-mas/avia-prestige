import { useEffect, useRef, useState } from 'react';
import { FINE, REDUCE } from '../motion';
import { useWhatsApp } from '../content/store';
import { WhatsApp } from './icons';

/** Écran d'ouverture : « Avia » apparaît, puis l'écran glisse vers le haut. */
export function Intro() {
  const [done, setDone] = useState(REDUCE);
  const [gone, setGone] = useState(REDUCE);
  useEffect(() => {
    let fired = false;
    const timers = [];
    const reveal = () => {
      if (fired) return;
      fired = true;
      setDone(true);
      document.body.classList.add('ready');
      timers.push(setTimeout(() => setGone(true), 1100));
    };
    if (REDUCE) { reveal(); return; }
    const t0 = performance.now();
    const go = () => timers.push(setTimeout(reveal, Math.max(0, 1500 - (performance.now() - t0))));
    if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true });
    timers.push(setTimeout(reveal, 3500));
    return () => { timers.forEach(clearTimeout); removeEventListener('load', go); };
  }, []);
  if (gone) return null;
  return (
    <div id="intro" className={done ? 'done' : undefined} aria-hidden="true">
      <div className="lg"><b><span>Avia</span></b><i /><small>Prestige</small></div>
    </div>
  );
}

/** Barre de progression de lecture + bouton WhatsApp flottant. */
export function ScrollUI() {
  const bar = useRef(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      bar.current.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
      setShow(scrollY > innerHeight * 0.6);
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); };
  }, []);
  const waLink = useWhatsApp();
  return (
    <>
      <div className="progress" ref={bar} aria-hidden="true" />
      <a className={'fab' + (show ? ' show' : '')} href={waLink()} target="_blank" rel="noopener" aria-label="Nous écrire sur WhatsApp">
        <span className="tip">Une question ? Écrivez-nous</span>
        <WhatsApp />
      </a>
    </>
  );
}

/** Curseur doré + boutons « magnétiques » (souris uniquement). */
export function Cursor() {
  const dot = useRef(null), ring = useRef(null);
  useEffect(() => {
    if (!FINE || REDUCE) return;
    let x = 0, y = 0, rx = 0, ry = 0, raf, mag = null;
    const move = e => {
      x = e.clientX; y = e.clientY;
      document.body.classList.add('has-cursor');
      dot.current.style.transform = `translate(${x}px,${y}px)`;
      const b = e.target.closest?.('.btn');
      if (mag && mag !== b) mag.style.transform = '';
      mag = b;
      if (b) {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(x - r.left - r.width / 2) * 0.18}px,${(y - r.top - r.height / 2) * 0.3}px)`;
      }
    };
    const leave = () => { document.body.classList.remove('has-cursor'); if (mag) mag.style.transform = ''; mag = null; };
    const over = e => ring.current.classList.toggle('hover', !!e.target.closest?.('a,button,.card,.stage,.ring-stage,input,select,textarea'));
    const loop = () => { rx += (x - rx) * 0.18; ry += (y - ry) * 0.18; ring.current.style.transform = `translate(${rx}px,${ry}px)`; raf = requestAnimationFrame(loop); };
    addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    document.addEventListener('pointerover', over);
    raf = requestAnimationFrame(loop);
    return () => {
      removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      document.removeEventListener('pointerover', over);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <><div className="cur" ref={dot} aria-hidden="true" /><div className="cur-ring" ref={ring} aria-hidden="true" /></>;
}
