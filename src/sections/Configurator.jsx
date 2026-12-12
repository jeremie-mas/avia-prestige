import { useEffect, useRef, useState } from 'react';
import { REDUCE, Reveal, Title } from '../motion';
import SectionLink from '../components/SectionLink';
import Box3D from '../components/Box3D';

const BOX_COLORS = [['#17130F', 'Noir'], ['#EFE6D6', 'Ivoire'], ['#1F3A32', 'Vert sapin'], ['#4A1C24', 'Bordeaux']];
const RIBBON_COLORS = [['#D4B47E', 'Champagne'], ['#B8892F', 'Or'], ['#F3EBDD', 'Ivoire'], ['#8E2C3A', 'Rouge']];

function Swatches({ colors, value, onChange }) {
  return (
    <div className="sw">
      {colors.map(([c, name]) => (
        <button type="button" key={c} style={{ '--c': c }} aria-pressed={value === c} aria-label={name} onClick={() => onChange(c)} />
      ))}
    </div>
  );
}

/** Coffret 3D à faire tourner, avec couleurs, message et ouverture. */
export default function Configurator() {
  const stage = useRef(null), box = useRef(null);
  const [bc, setBc] = useState(BOX_COLORS[0][0]);
  const [rc, setRc] = useState(RIBBON_COLORS[0][0]);
  const [msg, setMsg] = useState('Merci pour cette belle année');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const st = stage.current;
    let ry = -35, rx = -22, vy = REDUCE ? 0 : 0.18, drag = false, lx = 0, ly = 0, idle = true, raf, idleTimer;
    const down = e => { drag = true; idle = false; lx = e.clientX; ly = e.clientY; st.setPointerCapture(e.pointerId); };
    const move = e => {
      if (!drag) return;
      vy = (e.clientX - lx) * 0.5; ry += vy;
      rx = Math.max(-60, Math.min(10, rx - (e.clientY - ly) * 0.3));
      lx = e.clientX; ly = e.clientY;
    };
    const end = () => { drag = false; clearTimeout(idleTimer); idleTimer = setTimeout(() => { idle = true; }, 2500); };
    const frame = t => {
      if (!drag) { vy *= 0.95; if (idle && !REDUCE) vy += (0.18 - vy) * 0.02; ry += vy; }
      box.current.style.transform = `translateY(${REDUCE ? 0 : Math.sin(t / 900) * 8}px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      raf = requestAnimationFrame(frame);
    };
    st.addEventListener('pointerdown', down);
    st.addEventListener('pointermove', move);
    st.addEventListener('pointerup', end);
    st.addEventListener('pointercancel', end);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(idleTimer);
      st.removeEventListener('pointerdown', down);
      st.removeEventListener('pointermove', move);
      st.removeEventListener('pointerup', end);
      st.removeEventListener('pointercancel', end);
    };
  }, []);

  return (
    <section className="config" id="configurateur">
      <div className="wrap cfg">
        <Reveal className={'stage' + (open ? ' isopen' : '')} ref={stage} aria-label="Coffret 3D : faites glisser pour le tourner">
          <div className="floor" />
          <div className="glow" />
          <Box3D boxRef={box} bc={bc} rc={rc} msg={msg} open={open} />
          <div className="hint">Faites glisser pour tourner le coffret</div>
        </Reveal>
        <Reveal className="opts">
          <span className="eyebrow">04 / Configurateur 3D</span>
          <Title style={{ marginTop: 16 }}>Composez <em>votre coffret.</em></Title>
          <p style={{ color: 'var(--muted-dark)', margin: '20px 0 0' }}>Choisissez les couleurs, écrivez votre message, et ouvrez-le pour voir l’effet.</p>
          <h3>Couleur du coffret</h3>
          <Swatches colors={BOX_COLORS} value={bc} onChange={setBc} />
          <h3>Couleur du ruban</h3>
          <Swatches colors={RIBBON_COLORS} value={rc} onChange={setRc} />
          <h3>Votre message</h3>
          <input type="text" maxLength={34} value={msg} onChange={e => setMsg(e.target.value)} aria-label="Message sur le coffret" />
          <div className="row">
            <button type="button" className="btn btn-gold" onClick={() => setOpen(o => !o)}>{open ? 'Refermer le coffret' : 'Ouvrir le coffret'}</button>
            <SectionLink to="contact" className="btn btn-ghost">Commander ce coffret</SectionLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
