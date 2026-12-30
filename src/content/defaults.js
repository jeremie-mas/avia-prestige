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
    footerText: 'Box et paniers cadeaux prestige, composés et emballés à la main pour les entreprises et les particuliers.',
    instagram: '',
    facebook: '',
    linkedin: '',
  },
  hero: {
    eyebrow: 'Box & paniers cadeaux prestige',
    titre: 'Le cadeau qui',
    titreEm: 'fait la différence.',
    texte: 'Avia Prestige compose des box et des paniers cadeaux sur-mesure pour les entreprises et les particuliers : produits choisis un par un, emballage fait main, message personnalisé.',
    image: PHOTOS.hero,
    alt: 'Coffret à motifs noué d’un large ruban doré',
    atouts: [
      { titre: '100 % personnalisable', texte: 'Logo, couleurs, message' },
      { titre: 'Particuliers & entreprises', texte: 'Du coffret unique aux grandes commandes' },
      { titre: 'Réponse rapide', texte: 'Directement sur WhatsApp' },
    ],
  },
  bandeau: {
    mots: ['Coffrets d’entreprise', 'Paniers garnis', 'Box rondes', 'Coffrets prestige', 'Box cœur', 'Événements', 'Cadeaux clients', 'Sur-mesure', 'Cérémonies'],
  },
  collections: {
    titre: 'Nos collections',
    titreEm: 'à offrir',
    intro: 'Box, paniers, compositions fleuries : six univers pour commencer. Chaque cadeau s’adapte ensuite à votre budget et à votre image.',
    cartes: [
      { tag: '01 · Entreprises', titre: 'Corporate', texte: 'Des coffrets raffinés pour remercier partenaires, clients, collaborateurs et dirigeants.', image: PHOTOS.corporate },
      { tag: '02 · Haut de gamme', titre: 'Prestige', texte: 'Des compositions exclusives pour les grandes occasions.', image: PHOTOS.prestige },
      { tag: '03 · Célébrations', titre: 'Événementielle', texte: 'Cérémonies, célébrations et événements professionnels.', image: PHOTOS.celebration },
      { tag: '04 · Paniers', titre: 'Paniers garnis', texte: 'Fruits, douceurs et produits fins, dans un panier à offrir et à garder.', image: PHOTOS.panierGourmand },
      { tag: '05 · Fleurs', titre: 'Box fleuries', texte: 'Des fleurs présentées dans une box ronde ou en forme de cœur.', image: PHOTOS.roses },
      { tag: '06 · Unique', titre: 'Personnalisée', texte: 'Une création unique, imaginée selon vos envies, votre budget et votre identité.', image: PHOTOS.atelier },
    ],
  },
  themes: {
    titre: 'Une forme',
    titreEm: 'pour chaque cadeau',
    intro: 'Ronde, cœur, losange, slim ou panier garni : choisissez la forme, nous composons le reste.',
    coffrets: [
      { tag: 'Panier', titre: 'Le panier garni', texte: 'Un panier en osier rempli de boissons, de fruits et de gourmandises.', image: '/dessins/panier-garni.webp', alt: 'Dessin d’un panier en osier garni d’une bouteille, de fruits et de douceurs', couleur: '#9A4E1C', prix: 'Prix sur devis' },
      { tag: 'Ronde', titre: 'La box ronde', texte: 'Une forme douce, idéale pour les fleurs et les chocolats.', image: '/dessins/box-ronde.webp', alt: 'Dessin d’une box ronde anthracite garnie de roses roses', couleur: '#5E2B42', prix: 'Prix sur devis' },
      { tag: 'Losange', titre: 'La box losange', texte: 'Posée sur la pointe, elle se remarque au premier regard.', image: '/dessins/box-losange.webp', alt: 'Dessin d’une box ivoire posée en losange avec un grand nœud rouge', couleur: '#8A1420', prix: 'Prix sur devis' },
      { tag: 'Corbeille', titre: 'La corbeille cadeau', texte: 'Bougie, carnet, petites attentions : tout est présenté d’un seul coup d’œil.', image: '/dessins/corbeille.webp', alt: 'Dessin d’une corbeille tressée avec bougie, carnet et ruban ivoire', couleur: '#7A5A38', prix: 'Prix sur devis' },
      { tag: 'Octogonale', titre: 'La box octogonale', texte: 'Huit côtés, une allure sobre et originale.', image: '/dessins/box-octogonale.webp', alt: 'Dessin d’une box octogonale noire avec un nœud rouge', couleur: '#6A625A', prix: 'Prix sur devis' },
      { tag: 'Cœur', titre: 'La box cœur', texte: 'Pour dire l’essentiel, sans un mot de trop.', image: '/dessins/box-coeur.webp', alt: 'Dessin d’une box noire en forme de cœur avec un nœud rouge', couleur: '#6E5A4C', prix: 'Prix sur devis' },
      { tag: 'Slim', titre: 'La box slim', texte: 'Fine et élégante, parfaite pour un foulard, un carnet ou des chocolats.', image: '/dessins/box-slim.webp', alt: 'Dessin d’une box fine fuchsia avec un nœud rose', couleur: '#5B1440', prix: 'Prix sur devis' },
      { tag: 'Carrée', titre: 'La box carrée', texte: 'Le grand classique, à vos couleurs.', image: '/dessins/box-carree.webp', alt: 'Dessin d’une box carrée bleu nuit avec un nœud argenté', couleur: '#46658F', prix: 'Prix sur devis' },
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
    alt: 'Mains posant un nœud sur un petit coffret gris',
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
      { image: PHOTOS.corbeille, alt: 'Corbeille tressée nouée d’un ruban ivoire' },
      { image: PHOTOS.octogonales, alt: 'Deux box octogonales noires aux nœuds rouges' },
      { image: PHOTOS.panierFruits, alt: 'Panier tressé rempli de fruits' },
      { image: PHOTOS.coeurRoses, alt: 'Box noire en forme de cœur remplie de roses rouges' },
    ],
  },
  faq: {
    titre: 'Vos questions,',
    titreEm: 'nos réponses',
    intro: 'Une autre question ? Écrivez-nous sur WhatsApp, nous répondons rapidement.',
    questions: [
      { q: 'Quelles formes de box proposez-vous ?', r: 'Carrée, ronde, cœur, losange, octogonale, slim, mais aussi des paniers et des corbeilles. Une autre forme en tête ? Parlez-nous-en.' },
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
    options: ['Je souhaite être conseillé(e)', 'Corporate', 'Prestige', 'Événementielle', 'Personnalisée', 'Panier garni', 'Box fleurie', 'Box ronde, cœur ou autre forme'],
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
