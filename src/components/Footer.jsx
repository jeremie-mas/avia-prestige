import { useContent } from '../content/store';
import SectionLink from './SectionLink';

const Social = ({ label, href, children }) => href ? (
  <a href={href} target="_blank" rel="noopener" aria-label={label}>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">{children}</svg>
  </a>
) : null;

const List = ({ items }) => (
  <ul>{items.map(([to, label]) => <li key={to}><SectionLink to={to}>{label}</SectionLink></li>)}</ul>
);

export default function Footer() {
  const g = useContent('general');
  return (
    <footer>
      <div className="wrap">
        <div className="big"><em>Avia</em> Prestige</div>
        <div className="fcols">
          <div>
            <p style={{ margin: 0, maxWidth: 320 }}>{g.footerText}</p>
            <div className="social">
              <Social label="Instagram" href={g.instagram}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" /></Social>
              <Social label="Facebook" href={g.facebook}><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" /></Social>
              <Social label="LinkedIn" href={g.linkedin}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></Social>
            </div>
          </div>
          <div><h4>Coffrets</h4><List items={[['collections', 'Collections'], ['themes', 'Coffrets à thème'], ['sur-mesure', 'Sur-mesure'], ['configurateur', 'Configurateur 3D']]} /></div>
          <div><h4>Infos</h4><List items={[['savoir-faire', 'Savoir-faire'], ['etapes', 'Comment ça se passe'], ['faq', 'Questions fréquentes'], ['/blog', 'Blog']]} /></div>
          <div><h4>Contact</h4>
            <ul>
              <li><a href={`https://wa.me/${g.phone}`}>WhatsApp : {g.phoneLabel}</a></li>
              <li>{g.city}</li>
              <li><SectionLink to="contact">Demander un devis</SectionLink></li>
            </ul>
          </div>
        </div>
        <div className="fbottom">
          <span>© {new Date().getFullYear()} Avia Prestige. Tous droits réservés.</span>
          <nav aria-label="Liens légaux"><a href="#" onClick={e => e.preventDefault()}>Mentions légales</a><a href="#" onClick={e => e.preventDefault()}>Confidentialité</a></nav>
        </div>
      </div>
    </footer>
  );
}
