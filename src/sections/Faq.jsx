import { useRef, useState } from 'react';
import { Reveal, Title } from '../motion';

/* Réponses entre crochets : à compléter. */
const QA = [
  ['Peut-on ajouter notre logo et nos couleurs ?', 'Oui. L’emballage, le ruban, la carte et l’étiquette peuvent être personnalisés à l’image de votre entreprise.'],
  ['Y a-t-il une quantité minimum de commande ?', '[À préciser : quantité minimum.] Indiquez-nous votre besoin, nous vous dirons ce qui est possible.'],
  ['Quels sont les délais de préparation ?', '[À préciser : délai moyen.] Pour les grandes commandes de fin d’année, contactez-nous le plus tôt possible.'],
  ['Comment obtenir un devis ?', 'Remplissez le formulaire ci-dessous ou écrivez-nous sur WhatsApp. Nous revenons vers vous avec une proposition adaptée à votre budget.'],
  ['Livrez-vous les coffrets ?', '[À préciser : zones et conditions de livraison.]'],
  ['Quels moyens de paiement acceptez-vous ?', '[À préciser : moyens de paiement.]'],
];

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
  const [open, setOpen] = useState(-1);
  return (
    <section className="faq" id="faq">
      <div className="wrap faq-grid">
        <Reveal>
          <span className="eyebrow">07 / Questions fréquentes</span>
          <Title style={{ marginTop: 16 }}>Vos questions,<br /><em>nos réponses</em></Title>
          <p style={{ color: 'var(--muted)', margin: '24px 0 0' }}>Une autre question ? Écrivez-nous sur WhatsApp, nous répondons rapidement.</p>
        </Reveal>
        <Reveal>
          {QA.map(([q, a], i) => <Item key={q} id={'faq-' + i} q={q} a={a} open={open === i} onToggle={() => setOpen(o => (o === i ? -1 : i))} />)}
        </Reveal>
      </div>
    </section>
  );
}
