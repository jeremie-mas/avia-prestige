import { useContent } from '../content/store';
import { Reveal, Title } from '../motion';
import SectionLink from '../components/SectionLink';
import { Arrow } from '../components/icons';

export function Marquee() {
  const WORDS = useContent('bandeau').mots;
  return (
    <div className="marquee" aria-hidden="true">
      <div>{[...WORDS, ...WORDS].map((w, i) => <span key={i}>{w}</span>)}</div>
    </div>
  );
}

/* Mise en page : 6 cartes (la 6e mène au sur-mesure). */
const LAYOUT = [['c1', 'contact'], ['c2', 'contact'], ['c3', 'contact'], ['c5', 'themes'], ['c6', 'themes'], ['c4', 'sur-mesure']];

export default function Collections() {
  const s = useContent('collections');
  return (
    <section id="collections">
      <div className="wrap">
        <Reveal className="head">
          <div><span className="eyebrow">01 / Coffrets</span><Title>{s.titre}<br /><em>{s.titreEm}</em></Title></div>
          <p>{s.intro}</p>
        </Reveal>
        <div className="bento">
          {s.cartes.slice(0, 6).map((c, i) => (
            <Reveal as={SectionLink} to={LAYOUT[i][1]} key={i} className={'card ' + LAYOUT[i][0]} tilt={9} delay={(i + 1) % 4 * 80}>
              <img loading="lazy" decoding="async" src={c.image} alt={'Collection ' + c.titre} />
              <span className="tag">{c.tag}</span>
              <span className="go"><Arrow /></span>
              <h3 className="serif">{c.titre}</h3>
              <p>{c.texte}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
