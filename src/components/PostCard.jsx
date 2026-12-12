import { Link } from 'react-router-dom';
import { readTime } from '../data/articles';
import { Reveal } from '../motion';
import { Arrow } from './icons';

export default function PostCard({ a, delay }) {
  return (
    <Reveal as={Link} to={`/blog/${a.slug}`} className="post" tilt={8} delay={delay}>
      <div className="pic"><img loading="lazy" decoding="async" src={a.image} alt={a.alt} /></div>
      <div className="body">
        <span className="btag">{a.categorie}</span>
        <h3>{a.titre}</h3>
        <p>{a.resume}</p>
        <span className="bmeta">{readTime(a)}</span>
        <span className="more">Lire l’article <Arrow size={18} /></span>
      </div>
    </Reveal>
  );
}
