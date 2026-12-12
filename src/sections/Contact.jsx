import { useState } from 'react';
import { CITY, PHONE_LABEL, waLink } from '../config';
import { Reveal, Title } from '../motion';
import { Arrow, Pin, WhatsApp } from '../components/icons';

const COLLECTIONS = ['Je souhaite être conseillé(e)', 'Corporate', 'Prestige', 'Événementielle', 'Personnalisée', 'Coffret à thème'];

function validate(f) {
  const e = {};
  if (!f.nom.trim()) e.nom = 'Merci d’indiquer votre nom.';
  if (f.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) e.email = 'Adresse e-mail invalide.';
  if (f.tel.replace(/\D/g, '').length < 8) e.tel = 'Merci d’indiquer un numéro valide.';
  return e;
}

/** Formulaire de devis : prépare un message WhatsApp, rien n'est envoyé sans l'accord du client. */
export default function Contact() {
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const submit = ev => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const f = Object.fromEntries(new FormData(form));
    const e = validate(f);
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) { form.elements[first].focus(); return; }
    const lines = [
      'Bonjour Avia Prestige,', '\nJe souhaite un devis :',
      '• Nom : ' + f.nom.trim(),
      f.entreprise && '• Entreprise : ' + f.entreprise,
      f.email && '• E-mail : ' + f.email,
      '• Téléphone : ' + f.tel,
      '• Collection : ' + f.collection,
      f.quantite && '• Quantité / budget : ' + f.quantite,
    ].filter(Boolean);
    if (f.besoin.trim()) lines.push('', f.besoin.trim());
    window.open(waLink(lines.join('\n')), '_blank', 'noopener');
    setSent(true);
  };

  const field = (name, label, props = {}) => (
    <label>{label}
      <input name={name} aria-invalid={!!errors[name]} {...props} />
      {name in errors || props.required || name === 'email' ? <span className="err" aria-live="polite">{errors[name]}</span> : null}
    </label>
  );

  return (
    <section className="contact" id="contact">
      <div className="wrap cgrid">
        <Reveal>
          <span className="eyebrow">08 / Contact &amp; devis</span>
          <Title style={{ marginTop: 16 }}>Parlons de<br /><em>votre projet</em></Title>
          <p style={{ color: 'var(--muted)', margin: '24px 0 0' }}>Une occasion à célébrer, un partenariat à valoriser, une envie d’offrir ? Imaginons ensemble le coffret qui fera la différence.</p>
          <a className="wa" href={waLink()} target="_blank" rel="noopener">
            <span className="ic"><WhatsApp size={24} dot={false} /></span>
            <span><strong>Échangeons sur WhatsApp</strong><small>{PHONE_LABEL}</small></span>
          </a>
          <p style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '20px 0 0', color: 'var(--muted)' }}><Pin />{CITY}</p>
        </Reveal>
        <Reveal as="form" noValidate onSubmit={submit}>
          {field('nom', 'Nom et prénom *', { type: 'text', autoComplete: 'name', required: true })}
          {field('entreprise', 'Entreprise (facultatif)', { type: 'text', autoComplete: 'organization' })}
          {field('email', 'Adresse e-mail', { type: 'email', autoComplete: 'email' })}
          {field('tel', 'Téléphone *', { type: 'tel', autoComplete: 'tel', required: true })}
          <label>Collection
            <select name="collection">{COLLECTIONS.map(c => <option key={c}>{c}</option>)}</select>
          </label>
          {field('quantite', 'Quantité & budget', { type: 'text', placeholder: 'ex. 20 coffrets, budget par coffret' })}
          <label className="full">Description du besoin<textarea name="besoin" rows={4} /></label>
          <p className={'sent' + (sent ? ' on' : '')} role="status">Votre message est prêt dans WhatsApp : il ne reste qu’à l’envoyer.</p>
          <div className="formfoot">
            <span>* Champs obligatoires. Votre demande s’ouvre dans WhatsApp, rien n’est envoyé sans votre accord.</span>
            <button type="submit" className="btn btn-dark">Préparer ma demande <Arrow /></button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
