import { useEffect, useRef, useState } from 'react';
import { PHOTOS } from '../data/articles';
import { REDUCE, Reveal, Title } from '../motion';
import SectionLink from '../components/SectionLink';
import { Arrow, ArrowLeft } from '../components/icons';

const THEMES = [
  { img: PHOTOS.prestige, alt: 'Composition gourmande dans un coffret ivoire', tag: '01 · Gourmand', title: 'Le coffret gourmand', text: 'Douceurs et produits fins, pour savourer un moment précieux.' },
  { img: PHOTOS.celebration, alt: 'Coffrets ivoire et rubans', tag: '02 · Bien-être', title: 'Le coffret bien-être', text: 'Une parenthèse de douceur, offerte avec attention.' },
  { img: PHOTOS.corporate, alt: 'Coffret noir avec carnet, stylo et flasque', tag: '03 · Exécutif', title: 'Le coffret exécutif', text: 'Des essentiels raffinés pour dirigeants et partenaires.' },
  { img: PHOTOS.hero, alt: 'Coffret noir et ruban champagne', tag: '04 · Célébration', title: 'Le coffret de célébration', text: 'Pour marquer les grandes occasions.' },
  { img: PHOTOS.atelier, alt: 'Mains nouant un ruban autour d’un coffret', tag: '05 · Découverte', title: 'Le coffret découverte', text: 'Le plaisir de surprendre et de faire découvrir.' },
  { tag: '06 · Sur-mesure', title: 'Le coffret personnalisé', text: 'Une création qui ne ressemble qu’à vous : produits, couleurs, logo.' },
];
const N = THEMES.length, STEP = 360 / N;
const indexOf = t => ((Math.round(-t / STEP) % N) + N) % N;

export default function Themes() {
  const stage = useRef(null), ring = useRef(null), cards = useRef([]), target = useRef(0), lastUse = useRef(0);
  const [cur, setCur] = useState(0);
  const setTarget = v => { target.current = v; lastUse.current = performance.now(); setCur(indexOf(v)); };
  const goTo = i => { let d = i - indexOf(target.current); if (d > N / 2) d -= N; if (d < -N / 2) d += N; setTarget(target.current - d * STEP); };

  // carrousel 3D : glisser, flèches, lecture automatique
  useEffect(() => {
    const rg = ring.current, st = stage.current;
    let R = 0, angle = 0, drag = false, x0 = 0, a0 = 0, raf;
    const layout = () => {
      R = Math.round(rg.offsetWidth / 2 / Math.tan(Math.PI / N)) + 70;
      cards.current.forEach((c, i) => { c.style.transform = `rotateY(${i * STEP}deg) translateZ(${R}px)`; });
    };
    const down = e => { drag = true; x0 = e.clientX; a0 = target.current; st.setPointerCapture(e.pointerId); };
    const move = e => { if (drag) { target.current = a0 + (e.clientX - x0) * 0.35; lastUse.current = performance.now(); setCur(indexOf(target.current)); } };
    const up = () => { if (!drag) return; drag = false; target.current = Math.round(target.current / STEP) * STEP; setCur(indexOf(target.current)); };
    const auto = setInterval(() => {
      if (!REDUCE && !drag && performance.now() - lastUse.current > 6000) { target.current -= STEP; setCur(indexOf(target.current)); }
    }, 4000);
    const frame = () => {
      angle += (target.current - angle) * (REDUCE ? 1 : 0.08);
      rg.style.transform = `translateZ(${-R}px) rotateY(${angle}deg)`;
      cards.current.forEach((c, i) => {
        const a = (((i * STEP + angle) % 360) + 540) % 360 - 180, f = Math.max(0, Math.cos((a * Math.PI) / 180));
        c.style.opacity = (0.25 + 0.75 * f).toFixed(2);
        c.style.filter = `brightness(${(0.5 + 0.5 * f).toFixed(2)})`;
        c.style.pointerEvents = f > 0.9 ? 'auto' : 'none';
      });
      raf = requestAnimationFrame(frame);
    };
    layout();
    addEventListener('resize', layout);
    st.addEventListener('pointerdown', down);
    st.addEventListener('pointermove', move);
    st.addEventListener('pointerup', up);
    st.addEventListener('pointercancel', up);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(auto);
      removeEventListener('resize', layout);
      st.removeEventListener('pointerdown', down);
      st.removeEventListener('pointermove', move);
      st.removeEventListener('pointerup', up);
      st.removeEventListener('pointercancel', up);
    };
  }, []);

  return (
    <section className="ateliers" id="themes">
      <div className="wrap">
        <Reveal className="head">
          <div><span className="eyebrow">02 / Coffrets à thème</span><Title>Six univers<br /><em>à offrir</em></Title></div>
          <p>Faites tourner le carrousel pour les découvrir. Chaque coffret s’adapte à votre budget et à votre image.</p>
        </Reveal>
        <Reveal className="ring-stage" ref={stage} aria-roledescription="carrousel" aria-label="Coffrets à thème">
          <div className="ring" ref={ring}>
            {THEMES.map((t, i) => (
              <article className="ws" key={t.tag} ref={el => { cards.current[i] = el; }} aria-hidden={i !== cur}>
                <div className="art">
                  {t.img ? <img loading="lazy" decoding="async" src={t.img} alt={t.alt} /> : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="#D4B47E" strokeWidth="1.2" aria-hidden="true"><rect x="3" y="9" width="18" height="12" rx="1" /><path d="M3 13h18M12 9v12M12 9c-2-4-6-4-6-1s6 1 6 1zm0 0c2-4 6-4 6-1s-6 1-6 1z" /></svg>
                  )}
                </div>
                <span className="tag">{t.tag}</span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
                <div className="meta"><span>Prix sur devis</span><span>Personnalisable</span></div>
              </article>
            ))}
          </div>
        </Reveal>
        <div className="ring-ctrl">
          <button type="button" className="arrowbtn" aria-label="Coffret précédent" onClick={() => setTarget(target.current + STEP)}><ArrowLeft /></button>
          <div className="dots">
            {THEMES.map((t, i) => <button type="button" key={t.tag} aria-label={'Coffret ' + (i + 1)} aria-current={i === cur} onClick={() => goTo(i)} />)}
          </div>
          <button type="button" className="arrowbtn" aria-label="Coffret suivant" onClick={() => setTarget(target.current - STEP)}><Arrow size={20} /></button>
        </div>
        <div className="formats">
          {[['Entreprises', 'Clients, partenaires, collaborateurs, dirigeants.'], ['Particuliers', 'Anniversaires, remerciements, fêtes.'], ['Événements', 'Mariages, cérémonies, séminaires.']].map(([s, t], i) => (
            <Reveal key={s} tilt={7} delay={i * 80}><strong>{s}</strong><span>{t}</span></Reveal>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 48 }}><SectionLink to="contact" className="btn btn-gold">Demander un devis</SectionLink></div>
      </div>
    </section>
  );
}
