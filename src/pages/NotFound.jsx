import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  useEffect(() => { document.title = 'Page introuvable · Avia Prestige'; }, []);
  return (
    <section className="notfound">
      <div>
        <h1 className="serif">404</h1>
        <p>Cette page n’existe pas ou a été déplacée.</p>
        <Link to="/" className="btn btn-gold">Retour à l’accueil</Link>
      </div>
    </section>
  );
}
