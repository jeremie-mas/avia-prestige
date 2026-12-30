import { useEffect, useRef, useState } from 'react';
import { useContent } from '../content/store';
import { REDUCE, Reveal, Title } from '../motion';
import SectionLink from '../components/SectionLink';
import { Arrow, ArrowLeft } from '../components/icons';

const FALLBACK = '#2B2724';
const PLAY = 4500, REST = 9000; // rythme automatique, pause après une action

/** Vitrine des formes : le produit s'envole, le suivant grandit depuis le coin, le fond change de couleur. */
export default function Themes() {
  const c = useContent('themes');
  const items = c.coffrets, N = items.length;
  const [sel, setSel] = useState(0);
  const cur = sel % N;
  const stage = useRef(null), chips = useRef(null), hold = useRef(false), lastUse = useRef(-REST), x0 = useRef(null);
  const it = items[cur];

  const go = i => { lastUse.current = performance.now(); setSel(((i % N) + N) % N); };

  // lecture automatique, seulement quand la vitrine est à l'écran
  useEffect(() => {
    if (REDUCE || N < 2) return;
    let seen = false;
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.4 });
    io.observe(stage.current);
    const t = setInterval(() => {
      if (seen && !hold.current && !document.hidden && performance.now() - lastUse.current > REST) setSel(s => (s + 1) % N);
    }, PLAY);
    return () => { io.disconnect(); clearInterval(t); };
  }, [N]);

  // garde la forme choisie visible dans la liste (mobile), sans bouger la page
  useEffect(() => {
    const box = chips.current, el = box?.children[cur];
    if (el) box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' });
  }, [cur]);

  const place = i => (i === cur ? 'now' : i === (cur + 1) % N ? 'next' : i === (cur - 1 + N) % N ? 'out' : 'idle');
  const up = e => {
    if (x0.current == null) return;
    const d = e.clientX - x0.current;
    x0.current = null;
    if (Math.abs(d) > 45) go(cur + (d < 0 ? 1 : -1));
  };

  return (
    <section className="vitrine" id="themes" style={{ '--bg': it.couleur || FALLBACK }}>
      <div className="wrap">
        <div className="vt" ref={stage} role="group" aria-roledescription="carrousel" aria-label="Formes de box et paniers"
          onPointerEnter={e => { hold.current = e.pointerType === 'mouse'; }} onPointerLeave={() => { hold.current = false; x0.current = null; }}
          onFocus={e => { if (e.target.matches(':focus-visible')) hold.current = true; }} onBlur={() => { hold.current = false; }}>
          <div className="vt-text">
            <span className="eyebrow">02 / Formes &amp; paniers</span>
            <Title>{c.titre}<br /><em>{c.titreEm}</em></Title>
            <p className="vt-intro">{c.intro}</p>
            <div className="vt-nav">
              <button type="button" aria-label="Modèle précédent" onClick={() => go(cur - 1)}><ArrowLeft /></button>
              <button type="button" aria-label="Modèle suivant" onClick={() => go(cur + 1)}><Arrow size={20} /></button>
              <span aria-hidden="true">{String(cur + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}</span>
            </div>
          </div>

          <div className="vt-stage" onPointerDown={e => { x0.current = e.clientX; }} onPointerUp={up} onPointerCancel={() => { x0.current = null; }}>
            {items.map((t, i) => {
              const p = place(i);
              return (
                <div className={'vp ' + p} key={i} aria-hidden={p !== 'now'} onClick={p === 'next' ? () => go(i) : undefined}>
                  <div className="vp-in">
                    {t.image ? <img src={t.image} alt={t.alt || t.titre} draggable="false" decoding="async" /> : (
                      <svg viewBox="0 0 24 24" fill="none" stroke="#D4B47E" strokeWidth=".7" aria-hidden="true"><rect x="3" y="9" width="18" height="12" rx="1" /><path d="M3 13h18M12 9v12M12 9c-2-4-6-4-6-1s6 1 6 1zm0 0c2-4 6-4 6-1s-6 1-6 1z" /></svg>
                    )}
                  </div>
                  <i className="vp-sh" />
                </div>
              );
            })}
          </div>

          <div className="vt-info">
            <div className="vt-item" key={cur}>
              <h3>{it.titre}</h3>
              <p>{it.texte}</p>
              <strong>{it.prix || 'Prix sur devis'}</strong>
            </div>
            <span className="vt-lab" id="vt-lab">Choisissez la forme</span>
            <div className="vt-chips" ref={chips} role="group" aria-labelledby="vt-lab">
              {items.map((t, i) => <button type="button" key={i} aria-pressed={i === cur} onClick={() => go(i)}>{t.tag || t.titre}</button>)}
            </div>
            <SectionLink to="contact" className="btn vt-cta">Demander un devis <Arrow size={18} /></SectionLink>
          </div>
        </div>
        <div className="formats">
          {c.formats.map((f, i) => <Reveal key={i} tilt={7} delay={i * 80}><strong>{f.titre}</strong><span>{f.texte}</span></Reveal>)}
        </div>
      </div>
    </section>
  );
}
