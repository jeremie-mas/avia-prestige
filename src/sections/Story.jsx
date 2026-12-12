import { useEffect, useRef, useState } from 'react';
import { REDUCE, Title } from '../motion';
import Box3D from '../components/Box3D';
import MiniBox from '../components/MiniBox';

const STEPS = [
  ['Sélection', 'Chaque produit est choisi pour une composition harmonieuse.'],
  ['Emballage fait main', 'Papier, ruban et nœud, posés à la main.'],
  ['Votre signature', 'Votre logo, vos couleurs, votre message.'],
  ['Prêt à offrir', 'Un interlocuteur unique jusqu’à la remise des coffrets.'],
];
const ITEMS = [
  { s: '54px', bc: '#4A1C24', rc: '#D4B47E', d: '9s' },
  { s: '40px', bc: '#17130F', rc: '#D4B47E', d: '7s' },
  { s: '46px', bc: '#1F3A32', rc: '#EFE6D6', d: '11s' },
];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = x => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);

/** Scène pilotée par le défilement : le coffret tourne, s'ouvre, les produits en sortent. */
export default function Story() {
  const section = useRef(null), box = useRef(null), lid = useRef(null), stage = useRef(null), bar = useRef(null), items = useRef([]);
  const [step, setStep] = useState(0);

  useEffect(() => {
    let sp = 0, raf;
    const frame = t => {
      raf = requestAnimationFrame(frame);
      const r = section.current.getBoundingClientRect();
      sp += (clamp(-r.top / (r.height - innerHeight)) - sp) * (REDUCE ? 1 : 0.12);
      if (r.bottom < -50 || r.top > innerHeight + 50) return;
      const p = sp, o = ease(clamp((p - 0.32) / 0.22));
      box.current.style.transform = `translateY(${Math.sin(t / 900) * 6 + o * 40}px) rotateX(${-18 - p * 14}deg) rotateY(${-30 + p * 400}deg) scale(${0.95 + o * 0.1})`;
      lid.current.style.transform = `translateY(${-60 * o}px) translateZ(${-40 * o}px) rotateX(${115 * o}deg)`;
      stage.current.classList.toggle('isopen', o > 0.6);
      items.current.forEach((m, i) => {
        const k = ease(clamp((p - 0.5 - i * 0.06) / 0.22)), ang = i * 2.1 + p * 3;
        m.style.visibility = k < 0.02 ? 'hidden' : 'visible';
        m.style.scale = (0.05 + 0.95 * k).toFixed(3);
        m.style.translate = `${Math.cos(ang) * 150 * k}px ${-60 - 230 * k + i * 30 * k}px ${Math.sin(ang) * 120 * k}px`;
      });
      setStep(Math.min(3, Math.floor(p * 4.2)));
      bar.current.style.width = (p * 100).toFixed(1) + '%';
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="story" id="savoir-faire" ref={section}>
      <div className="story-pin">
        <div className="wrap story-grid">
          <div className="story-text">
            <span className="eyebrow">03 / Savoir-faire</span>
            <Title style={{ margin: '16px 0 36px' }}>Un coffret,<br /><em>pièce par pièce</em></Title>
            <ol className="story-steps">
              {STEPS.map(([s, t], i) => <li key={s} className={i === step ? 'on' : undefined}><strong>{s}</strong><span>{t}</span></li>)}
            </ol>
          </div>
          <div className="story-stage" ref={stage} aria-hidden="true">
            <div className="floor" />
            <div className="glow" />
            <div className="items">
              {ITEMS.map((m, i) => <MiniBox key={i} {...m} ref={el => { items.current[i] = el; }} />)}
            </div>
            <Box3D boxRef={box} lidRef={lid} bc="#EFE6D6" rc="#B8892F" msg="Avia Prestige" />
          </div>
        </div>
        <div className="story-bar"><span ref={bar} /></div>
      </div>
    </section>
  );
}
