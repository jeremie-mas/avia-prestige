import { PHOTOS } from '../data/articles';
import { Reveal, Title } from '../motion';
import SectionLink from '../components/SectionLink';
import { Arrow } from '../components/icons';

const WORDS = ['Coffrets d’entreprise', 'Coffrets prestige', 'Événements', 'Cadeaux clients', 'Sur-mesure', 'Cérémonies'];

export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div>{[...WORDS, ...WORDS].map((w, i) => <span key={i}>{w}</span>)}</div>
    </div>
  );
}

const CARDS = [
  { cls: 'c1', img: PHOTOS.corporate, tag: '01 · Entreprises', title: 'Corporate', text: 'Des coffrets raffinés pour remercier partenaires, clients, collaborateurs et dirigeants.', to: 'contact' },
  { cls: 'c2', img: PHOTOS.prestige, tag: '02 · Haut de gamme', title: 'Prestige', text: 'Des compositions exclusives pour les grandes occasions.', to: 'contact' },
  { cls: 'c3', img: PHOTOS.celebration, tag: '03 · Célébrations', title: 'Événementielle', text: 'Cérémonies, célébrations et événements professionnels.', to: 'contact' },
  { cls: 'c4', img: PHOTOS.atelier, tag: '04 · Unique', title: 'Personnalisée', text: 'Une création unique, imaginée selon vos envies, votre budget et votre identité.', to: 'sur-mesure' },
];

export default function Collections() {
  return (
    <section id="collections">
      <div className="wrap">
        <Reveal className="head">
          <div><span className="eyebrow">01 / Coffrets</span><Title>Nos collections<br /><em>de coffrets</em></Title></div>
          <p>Quatre univers pour commencer. Chaque coffret s’adapte ensuite à votre budget et à votre image.</p>
        </Reveal>
        <div className="bento">
          {CARDS.map((c, i) => (
            <Reveal as={SectionLink} to={c.to} key={c.title} className={'card ' + c.cls} tilt={9} delay={(i + 1) % 4 * 80}>
              <img loading="lazy" decoding="async" src={c.img} alt={'Coffret de la collection ' + c.title} />
              <span className="tag">{c.tag}</span>
              <span className="go"><Arrow /></span>
              <h3 className="serif">{c.title}</h3>
              <p>{c.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
