import { Link } from 'react-router-dom';

/** Lien vers une section de l'accueil (id) ou vers une page (chemin commençant par /). */
export default function SectionLink({ to, ...rest }) {
  const target = to.startsWith('/') ? to : { pathname: '/', hash: '#' + to };
  return <Link to={target} {...rest} />;
}
