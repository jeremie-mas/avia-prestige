import { useEffect, useRef } from 'react';
import { PHOTOS } from '../data/articles';
import { REDUCE, splitHero } from '../motion';
import SectionLink from '../components/SectionLink';
import MiniBox from '../components/MiniBox';
import { Arrow } from '../components/icons';

const MINIS = [
  { pos: { right: '9%', top: '16%', animationDelay: '-1s' }, box: { s: '78px', bc: '#EFE6D6', rc: '#B8892F', d: '18s' } },
  { pos: { right: '30%', top: '11%', animationDelay: '-3s' }, box: { s: '44px', bc: '#17130F', rc: '#D4B47E', d: '13s', reverse: true } },
  { pos: { right: '20%', top: '36%', animationDelay: '-2s' }, box: { s: '56px', bc: '#4A1C24', rc: '#D4B47E', d: '21s' } },
];

export default function Hero() {
  const hero = useRef(null), img = useRef(null), wrap = useRef(null), canvas = useRef(null), minis = useRef(null);

  // profondeur à la souris, parallaxe au défilement, poussière dorée
  useEffect(() => {
    const h = hero.current, cv = canvas.current, ctx = cv.getContext('2d');
    let mx = 0, my = 0, cx = 0, cy = 0, P = [], raf;
    const move = e => { const r = h.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - 0.5; my = (e.clientY - r.top) / r.height - 0.5; };
    const leave = () => { mx = my = 0; };
    const size = () => {
      cv.width = h.offsetWidth * devicePixelRatio;
      cv.height = h.offsetHeight * devicePixelRatio;
      P = Array.from({ length: Math.min(90, h.offsetWidth / 14) }, () => ({ x: Math.random(), y: Math.random(), z: Math.random() * 0.9 + 0.1, s: Math.random() * 0.6 + 0.2, a: Math.random() * 6.28 }));
    };
    const loop = () => {
      cx += (mx - cx) * 0.06; cy += (my - cy) * 0.06;
      const sy = scrollY, hh = h.offsetHeight;
      if (sy < hh * 1.2) {
        img.current.style.transform = `scale(1.12) translate3d(${cx * -30}px,${cy * -20 + sy * 0.25}px,0) rotateY(${cx * 3}deg)`;
        wrap.current.style.transform = `perspective(1200px) translate3d(${cx * 18}px,${sy * -0.15}px,0) rotateY(${cx * 5}deg) rotateX(${cy * -4}deg)`;
        wrap.current.style.opacity = Math.max(0, 1 - sy / (hh * 0.8));
        minis.current.style.transform = `translate3d(${cx * -70}px,${cy * -50 - sy * 0.4}px,0) rotateY(${cx * 10}deg)`;
        const W = cv.width, H = cv.height;
        ctx.clearRect(0, 0, W, H);
        for (const p of P) {
          p.y -= 0.00035 * p.z; p.a += 0.01; if (p.y < -0.02) p.y = 1.02;
          const x = (p.x + Math.sin(p.a) * 0.01) * W + cx * -60 * p.z * devicePixelRatio, y = p.y * H + cy * -40 * p.z * devicePixelRatio;
          ctx.beginPath();
          ctx.arc(x, y, (p.s + p.z * 1.6) * devicePixelRatio, 0, 6.28);
          ctx.fillStyle = `rgba(232,200,140,${0.15 + p.z * 0.55 * (0.6 + 0.4 * Math.sin(p.a * 3))})`;
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(loop);
    };
    size();
    addEventListener('resize', size);
    h.addEventListener('pointermove', move);
    h.addEventListener('pointerleave', leave);
    if (!REDUCE) raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('resize', size);
      h.removeEventListener('pointermove', move);
      h.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <section className="hero" id="accueil" ref={hero}>
      <img ref={img} src={PHOTOS.hero} alt="Coffret noir habillé d’un ruban de satin champagne" />
      <canvas id="dust" ref={canvas} aria-hidden="true" />
      <div className="minis" ref={minis} aria-hidden="true">
        {MINIS.map((m, i) => <div className="mw" style={m.pos} key={i}><MiniBox {...m.box} /></div>)}
      </div>
      <div className="wrap" ref={wrap}>
        <span className="eyebrow" style={{ color: 'var(--gold)' }}>Coffrets cadeaux prestige</span>
        <h1 className="serif">{splitHero(<>Le cadeau qui <em>fait la différence.</em></>)}</h1>
        <p>Avia Prestige compose des coffrets cadeaux sur-mesure pour les entreprises et les particuliers : produits choisis un par un, emballage fait main, message personnalisé.</p>
        <div className="cta">
          <SectionLink to="collections" className="btn btn-gold">Découvrir les collections <Arrow /></SectionLink>
          <SectionLink to="configurateur" className="btn btn-ghost">Composer mon coffret</SectionLink>
        </div>
        <div className="facts">
          <div><strong>100 % personnalisable</strong><span>Logo, couleurs, message</span></div>
          <div><strong>Particuliers &amp; entreprises</strong><span>Du coffret unique aux grandes commandes</span></div>
          <div><strong>Réponse rapide</strong><span>Directement sur WhatsApp</span></div>
        </div>
      </div>
    </section>
  );
}
