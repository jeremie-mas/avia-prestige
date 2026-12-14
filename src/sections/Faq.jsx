import { useRef, useState } from 'react';
import { Reveal, Title } from '../motion';
import { useContent } from '../content/store';


function Item({ q, a, open, onToggle, id }) {
  const ans = useRef(null);
  return (
    <div className={'qa' + (open ? ' open' : '')}>
      <button type="button" className="q" aria-expanded={open} aria-controls={id} onClick={onToggle}>{q}<i aria-hidden="true" /></button>
      <div className="ans" id={id} ref={ans} role="region" style={{ height: open ? ans.current?.scrollHeight ?? 'auto' : 0 }}>
        <p>{a}</p>
      </div>
    </div>
  );
}

export default function Faq() {
  const c = useContent('faq');
  const [open, setOpen] = useState(-1);
  return (
    <section className="faq" id="faq">
      <div className="wrap faq-grid">
        <Reveal>
          <span className="eyebrow">07 / Questions fréquentes</span>
          <Title style={{ marginTop: 16 }}>{c.titre}<br /><em>{c.titreEm}</em></Title>
          <p style={{ color: 'var(--muted)', margin: '24px 0 0' }}>{c.intro}</p>
        </Reveal>
        <Reveal>
          {c.questions.map(({ q, r: a }, i) => <Item key={i} id={'faq-' + i} q={q} a={a} open={open === i} onToggle={() => setOpen(o => (o === i ? -1 : i))} />)}
        </Reveal>
      </div>
    </section>
  );
}
