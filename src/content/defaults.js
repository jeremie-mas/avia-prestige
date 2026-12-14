/* Contenu par défaut du site.
   Il s'affiche tant que Supabase n'est pas configuré ou ne répond pas.
   Dès qu'une section est enregistrée depuis /admin, la version de la base la remplace. */
import { ARTICLES, PHOTOS } from '../data/articles';

export const DEFAULTS = {
  general: {
    phone: '22890095352',
    phoneLabel: '+228 90 09 53 52',
    city: 'Lomé, Togo',
    defaultMsg: 'Bonjour, je souhaite en savoir plus sur vos coffrets cadeaux.',
    footerText: 'Coffrets cadeaux prestige, composés et emballés à la main pour les entreprises et les particuliers.',
    instagram: '',
    facebook: '',
    linkedin: '',
  },
  hero: {
    eyebrow: 'Coffrets cadeaux prestige',
    titre: 'Le cadeau qui',
    titreEm: 'fait la différence.',
    texte: 'Avia Prestige compose des coffrets cadeaux sur-mesure pour les entreprises et les particuliers : produits choisis un par un, emballage fait main, message personnalisé.',
    image: PHOTOS.hero,
    alt: 'Coffret noir habillé d’un ruban de satin champagne',
    atouts: [
      { titre: '100 % personnalisable', texte: 'Logo, couleurs, message' },
      { titre: 'Particuliers & entreprises', texte: 'Du coffret unique aux grandes commandes' },
      { titre: 'Réponse rapide', texte: 'Directement sur WhatsApp' },
    ],
  },
  bandeau: {
    mots: ['Coffrets d’entreprise', 'Coffrets prestige', 'Événements', 'Cadeaux clients', 'Sur-mesure', 'Cérémonies'],
  },
  collections: {
    titre: 'Nos collections',
    titreEm: 'de coffrets',
    intro: 'Quatre univers pour commencer. Chaque coffret s’adapte ensuite à votre budget et à votre image.',
    cartes: [
      { tag: '01 · Entreprises', titre: 'Corporate', texte: 'Des coffrets raffinés pour remercier partenaires, clients, collaborateurs et dirigeants.', image: PHOTOS.corporate },
      { tag: '02 · Haut de gamme', titre: 'Prestige', texte: 'Des compositions exclusives pour les grandes occasions.', image: PHOTOS.prestige },
      { tag: '03 · Célébrations', titre: 'Événementielle', texte: 'Cérémonies, célébrations et événements professionnels.', image: PHOTOS.celebration },
      { tag: '04 · Unique', titre: 'Personnalisée', texte: 'Une création unique, imaginée selon vos envies, votre budget et votre identité.', image: PHOTOS.atelier },
    ],
  },
  themes: {
    titre: 'Six univers',
    titreEm: 'à offrir',
    intro: 'Faites tourner le carrousel pour les découvrir. Chaque coffret s’adapte à votre budget et à votre image.',
    coffrets: [
      { tag: '01 · Gourmand', titre: 'Le coffret gourmand', texte: 'Douceurs et produits fins, pour savourer un moment précieux.', image: PHOTOS.prestige, alt: 'Composition gourmande dans un coffret ivoire', prix: 'Prix sur devis' },
      { tag: '02 · Bien-être', titre: 'Le coffret bien-être', texte: 'Une parenthèse de douceur, offerte avec attention.', image: PHOTOS.celebration, alt: 'Coffrets ivoire et rubans', prix: 'Prix sur devis' },
      { tag: '03 · Exécutif', titre: 'Le coffret exécutif', texte: 'Des essentiels raffinés pour dirigeants et partenaires.', image: PHOTOS.corporate, alt: 'Coffret noir avec carnet, stylo et flasque', prix: 'Prix sur devis' },
      { tag: '04 · Célébration', titre: 'Le coffret de célébration', texte: 'Pour marquer les grandes occasions.', image: PHOTOS.hero, alt: 'Coffret noir et ruban champagne', prix: 'Prix sur devis' },
      { tag: '05 · Découverte', titre: 'Le coffret découverte', texte: 'Le plaisir de surprendre et de faire découvrir.', image: PHOTOS.atelier, alt: 'Mains nouant un ruban autour d’un coffret', prix: 'Prix sur devis' },
      { tag: '06 · Sur-mesure', titre: 'Le coffret personnalisé', texte: 'Une création qui ne ressemble qu’à vous : produits, couleurs, logo.', image: '', alt: '', prix: 'Prix sur devis' },
    ],
    formats: [
      { titre: 'Entreprises', texte: 'Clients, partenaires, collaborateurs, dirigeants.' },
      { titre: 'Particuliers', texte: 'Anniversaires, remerciements, fêtes.' },
      { titre: 'Événements', texte: 'Mariages, cérémonies, séminaires.' },
    ],
  },
  savoirFaire: {
    titre: 'Un coffret,',
    titreEm: 'pièce par pièce',
    etapes: [
      { titre: 'Sélection', texte: 'Chaque produit est choisi pour une composition harmonieuse.' },
      { titre: 'Emballage fait main', texte: 'Papier, ruban et nœud, posés à la main.' },
      { titre: 'Votre signature', texte: 'Votre logo, vos couleurs, votre message.' },
      { titre: 'Prêt à offrir', texte: 'Un interlocuteur unique jusqu’à la remise des coffrets.' },
    ],
  },
  surMesure: {
    titre: 'Un coffret',
    titreEm: 'à vos couleurs',
    texte: 'Parce que chaque relation est unique, nous créons des coffrets qui reflètent votre image et transmettent parfaitement votre message.',
    image: PHOTOS.atelier,
    alt: 'Mains nouant un ruban de satin autour d’un coffret',
    badge: 'Chaque coffret est assemblé et emballé à la main, avec soin.',
    points: ['Emballage personnalisé', 'Intégration de votre logo', 'Sélection des produits', 'Message personnalisé', 'Couleurs de votre entreprise'],
  },
  deroule: {
    titre: 'Comment',
    titreEm: 'ça se passe',
    intro: 'Un accompagnement simple et attentif, à chaque instant de votre projet.',
    etapes: [
      { titre: 'Exprimez votre besoin', texte: 'L’occasion, le nombre de coffrets et votre budget.' },
      { titre: 'Imaginons ensemble', texte: 'Nous vous proposons une composition adaptée.' },
      { titre: 'Nous préparons', texte: 'Chaque création est assemblée et emballée avec soin.' },
      { titre: 'Vous offrez', texte: 'Vos coffrets sont prêts à être remis.' },
    ],
    galerie: [
      { image: PHOTOS.prestige, alt: 'Composition gourmande dans un coffret ivoire' },
      { image: PHOTOS.celebration, alt: 'Coffrets de célébration' },
      { image: PHOTOS.corporate, alt: 'Coffret exécutif' },
      { image: PHOTOS.hero, alt: 'Coffret noir et ruban champagne' },
    ],
  },
  faq: {
    titre: 'Vos questions,',
    titreEm: 'nos réponses',
    intro: 'Une autre question ? Écrivez-nous sur WhatsApp, nous répondons rapidement.',
    questions: [
      { q: 'Peut-on ajouter notre logo et nos couleurs ?', r: 'Oui. L’emballage, le ruban, la carte et l’étiquette peuvent être personnalisés à l’image de votre entreprise.' },
      { q: 'Y a-t-il une quantité minimum de commande ?', r: '[À préciser : quantité minimum.] Indiquez-nous votre besoin, nous vous dirons ce qui est possible.' },
      { q: 'Quels sont les délais de préparation ?', r: '[À préciser : délai moyen.] Pour les grandes commandes de fin d’année, contactez-nous le plus tôt possible.' },
      { q: 'Comment obtenir un devis ?', r: 'Remplissez le formulaire ci-dessous ou écrivez-nous sur WhatsApp. Nous revenons vers vous avec une proposition adaptée à votre budget.' },
      { q: 'Livrez-vous les coffrets ?', r: '[À préciser : zones et conditions de livraison.]' },
      { q: 'Quels moyens de paiement acceptez-vous ?', r: '[À préciser : moyens de paiement.]' },
    ],
  },
  contact: {
    titre: 'Parlons de',
    titreEm: 'votre projet',
    intro: 'Une occasion à célébrer, un partenariat à valoriser, une envie d’offrir ? Imaginons ensemble le coffret qui fera la différence.',
    options: ['Je souhaite être conseillé(e)', 'Corporate', 'Prestige', 'Événementielle', 'Personnalisée', 'Coffret à thème'],
  },
  blog: {
    titre: 'Le blog',
    titreEm: 'Avia',
    intro: 'Conseils, idées et coulisses de nos coffrets : tout pour offrir avec justesse, aux clients comme aux proches.',
  },
  articles: {
    liste: ARTICLES.map(a => ({ ...a, contenu: a.contenu.trim(), publie: true })),
  },
};
