/* Coordonnées : à modifier ici, elles sont reprises partout sur le site. */
export const PHONE = '22890095352';
export const PHONE_LABEL = '+228 90 09 53 52';
export const CITY = 'Lomé, Togo';
export const DEFAULT_MSG = 'Bonjour, je souhaite en savoir plus sur vos coffrets cadeaux.';
export const waLink = (text = DEFAULT_MSG) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

/* Liens du menu : un id = section de l'accueil, un chemin = page. */
export const NAV = [
  ['collections', 'Collections'],
  ['themes', 'Coffrets à thème'],
  ['configurateur', 'Configurateur 3D'],
  ['sur-mesure', 'Sur-mesure'],
  ['/blog', 'Blog'],
  ['contact', 'Contact'],
];
