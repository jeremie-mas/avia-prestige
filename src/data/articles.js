/* Articles du blog Avia Prestige.
   Pour ajouter un article : copiez un bloc { ... } et changez slug, titre, catégorie, image, résumé et contenu. */
/* Photos libres de droits, stockées dans public/photos (sources : CREDITS-PHOTOS.md). */
export const PHOTOS = {
  hero: '/photos/hero.webp',
  corporate: '/photos/corporate.webp',
  prestige: '/photos/prestige.webp',
  celebration: '/photos/celebration.webp',
  atelier: '/photos/atelier.webp',
  panierGourmand: '/photos/panier-gourmand.webp',
  panierFruits: '/photos/panier-fruits.webp',
  panierEmballe: '/photos/panier-emballe.webp',
  corbeille: '/photos/corbeille.webp',
  roses: '/photos/roses.webp',
  octogonales: '/photos/octogonales.webp',
  entrepriseSerie: '/photos/entreprise-serie.webp',
  finAnnee: '/photos/fin-annee.webp',
  personnaliser: '/photos/personnaliser.webp',
  emballage: '/photos/emballage.webp',
  carte: '/photos/carte.webp',
  coeurRoses: '/photos/coeur-roses.webp',
};

export const ARTICLES = [
  {
    slug: 'choisir-cadeau-entreprise',
    titre: 'Comment choisir un cadeau d’entreprise qui marque les esprits',
    categorie: 'Conseils',
    image: PHOTOS.entrepriseSerie,
    alt: 'Rangée de sacs cadeaux bruns étiquetés et noués',
    resume: 'Clients, partenaires, collaborateurs : cinq questions à se poser avant de choisir, pour un cadeau qui renforce vraiment la relation.',
    contenu: `
<p class="lead">Un cadeau d’entreprise réussi ne se mesure pas à son prix. Il se mesure à ce qu’il dit de la relation : de l’attention, de la reconnaissance, et le soin que vous y avez mis.</p>
<h2>1. À qui s’adresse le cadeau ?</h2>
<p>Un client fidèle, un nouveau partenaire, une équipe entière ou un dirigeant n’attendent pas la même chose. Commencez par lister vos destinataires et regroupez-les par type de relation : cela vous aidera à définir plusieurs niveaux de coffrets plutôt qu’un seul modèle pour tous.</p>
<h2>2. Quel message voulez-vous faire passer ?</h2>
<p>Remercier pour une année de collaboration, célébrer un contrat, accueillir un nouveau collaborateur : le message guide le choix des produits et le ton de la carte.</p>
<blockquote>Le bon cadeau est celui qui donne l’impression d’avoir été pensé pour la personne qui le reçoit.</blockquote>
<h2>3. Quel budget par coffret ?</h2>
<p>Fixez un budget par destinataire plutôt qu’un budget global. Vous pourrez ainsi composer des coffrets cohérents à chaque niveau, sans compromis sur la présentation.</p>
<h2>4. Utile, gourmand ou symbolique ?</h2>
<ul><li><strong>Utile</strong> : carnet, stylo, accessoires de bureau de qualité.</li><li><strong>Gourmand</strong> : douceurs et produits fins, toujours appréciés.</li><li><strong>Symbolique</strong> : un objet qui rappelle un moment partagé.</li></ul>
<h2>5. La présentation, enfin</h2>
<p>Un emballage soigné, un ruban bien noué et une carte écrite avec attention transforment un simple objet en vrai cadeau. C’est souvent ce dont on se souvient le plus.</p>`
  },
  {
    slug: 'cadeaux-fin-annee-calendrier',
    titre: 'Cadeaux de fin d’année : bien s’organiser pour ne rien laisser au hasard',
    categorie: 'Entreprises',
    image: PHOTOS.finAnnee,
    alt: 'Mains nouant un cadeau près d’une guirlande lumineuse',
    resume: 'La fin d’année arrive toujours plus vite que prévu. Voici un déroulé simple pour préparer vos coffrets sereinement.',
    contenu: `
<p class="lead">Les cadeaux de fin d’année sont un moment fort pour remercier vos clients et vos équipes. Pour qu’ils arrivent à temps et soient à la hauteur, mieux vaut s’y prendre tôt.</p>
<h2>Deux à trois mois avant : faire la liste</h2>
<p>Listez les destinataires, fixez le budget par coffret et repérez les envois groupés. C’est le bon moment pour demander un devis.</p>
<h2>Six à huit semaines avant : valider la composition</h2>
<p>Choisissez les produits, les couleurs, le ruban et validez la personnalisation : logo, carte, message.</p>
<h2>Trois à quatre semaines avant : préparation</h2>
<p>Les coffrets sont composés et emballés. Préparez de votre côté les adresses et les noms pour les cartes.</p>
<h2>Les derniers jours : la remise</h2>
<p>Remise en main propre, envoi ou distribution en interne : prévoyez qui s’en charge et quand.</p>
<blockquote>Plus la commande est grande, plus il est utile de nous contacter tôt.</blockquote>`
  },
  {
    slug: 'personnaliser-coffret-marque',
    titre: 'Personnaliser un coffret à l’image de votre marque',
    categorie: 'Personnalisation',
    image: PHOTOS.personnaliser,
    alt: 'Mains tenant une box au ruban bordeaux près d’enveloppes',
    resume: 'Logo, couleurs, ruban, carte : tous les détails qui transforment un joli coffret en cadeau signé par votre entreprise.',
    contenu: `
<p class="lead">Un coffret personnalisé prolonge votre image de marque jusque dans les mains de vos clients. La clé : de la cohérence, et de la retenue.</p>
<h2>Les couleurs</h2>
<p>Reprenez une ou deux couleurs de votre charte pour le coffret ou le ruban. Une touche suffit : l’élégance vient souvent de la sobriété.</p>
<h2>Le logo</h2>
<p>Sur une étiquette, un sticker ou la carte, le logo signe le cadeau sans l’envahir. Évitez de le multiplier sur chaque élément.</p>
<h2>La carte et le message</h2>
<p>C’est l’élément le plus personnel. Un message court, sincère et signé vaut mieux qu’un long texte générique.</p>
<h2>Le choix des produits</h2>
<p>Des produits qui racontent quelque chose de votre entreprise ou de votre région donnent du sens au coffret.</p>
<ul><li>Emballage aux couleurs de l’entreprise</li><li>Logo sur étiquette ou carte</li><li>Message personnalisé</li><li>Sélection de produits adaptée</li></ul>`
  },
  {
    slug: 'art-de-l-emballage',
    titre: 'L’art de l’emballage : pourquoi la présentation compte autant que le contenu',
    categorie: 'Savoir-faire',
    image: PHOTOS.emballage,
    alt: 'Table d’emballage avec ruban, papier et cadeaux',
    resume: 'Avant même d’être ouvert, un cadeau parle déjà. Plongée dans les gestes qui font la différence.',
    contenu: `
<p class="lead">On ne découvre un cadeau qu’une seule fois. Ce premier regard, avant l’ouverture, crée l’émotion : c’est tout le rôle de l’emballage.</p>
<h2>Le choix du coffret</h2>
<p>Rigide, bien proportionné, d’une couleur sobre : le coffret donne le ton. Le noir et l’ivoire restent des valeurs sûres pour un rendu élégant.</p>
<h2>Le ruban et le nœud</h2>
<p>Un ruban de satin bien tendu et un nœud régulier font toute la différence. Ce sont des gestes simples, mais qui demandent de la précision.</p>
<blockquote>Un nœud bien fait se remarque à peine. Un nœud raté se voit tout de suite.</blockquote>
<h2>L’intérieur</h2>
<p>Papier de soie, calage, disposition des produits : l’ouverture doit être aussi soignée que l’extérieur. Rien ne doit bouger, tout doit être visible d’un coup d’œil.</p>
<h2>La carte</h2>
<p>Glissée sous le ruban ou posée sur les produits, elle est le dernier détail, et souvent celui qu’on garde.</p>`
  },
  {
    slug: 'que-mettre-coffret-gourmand',
    titre: 'Que mettre dans un coffret gourmand ?',
    categorie: 'Idées cadeaux',
    image: PHOTOS.panierGourmand,
    alt: 'Panier en bois garni de douceurs et de fleurs',
    resume: 'Sucré, salé, boissons : nos repères pour composer un coffret équilibré qui plaira au plus grand nombre.',
    contenu: `
<p class="lead">Le coffret gourmand plaît à presque tout le monde. Pour qu’il soit réussi, tout est question d’équilibre entre les saveurs, les formats et la présentation.</p>
<h2>Varier les plaisirs</h2>
<ul><li><strong>Sucré</strong> : chocolats, confiseries, biscuits fins.</li><li><strong>Salé</strong> : tartinables, épices, apéritifs.</li><li><strong>À boire</strong> : thé, café, jus ou boisson d’exception.</li></ul>
<h2>Penser aux contraintes</h2>
<p>Pour un cadeau d’entreprise, prévoyez une option sans alcool et pensez aux régimes particuliers si vous connaissez vos destinataires.</p>
<h2>Soigner la mise en scène</h2>
<p>Des formats de tailles différentes, un calage soigné et un produit « star » au centre rendent le coffret généreux dès l’ouverture.</p>
<blockquote>Mieux vaut quelques produits d’exception qu’un coffret rempli au hasard.</blockquote>`
  },
  {
    slug: 'rediger-message-cadeau',
    titre: 'Bien rédiger le message qui accompagne un cadeau',
    categorie: 'Conseils',
    image: PHOTOS.carte,
    alt: 'Carte blanche, stylo doré et ruban de satin',
    resume: 'Quelques lignes suffisent, à condition qu’elles soient sincères. Nos conseils et exemples pour trouver les bons mots.',
    contenu: `
<p class="lead">La carte est souvent ce que l’on garde d’un cadeau. Quelques mots bien choisis lui donnent tout son sens.</p>
<h2>Faire court</h2>
<p>Deux à quatre phrases suffisent. Le message doit pouvoir se lire en un instant.</p>
<h2>Être précis</h2>
<p>Évoquez un moment, un projet ou une qualité de la personne. C’est ce qui distingue un message sincère d’une formule toute faite.</p>
<h2>Quelques exemples</h2>
<ul><li>« Merci pour la confiance que vous nous accordez depuis le début de notre collaboration. »</li><li>« Bienvenue dans l’équipe : nous sommes heureux de vous compter parmi nous. »</li><li>« Merci pour cette belle année, et à la prochaine aventure ensemble. »</li></ul>
<h2>Signer</h2>
<p>Une signature manuscrite, même brève, change tout. Pour les grandes commandes, une signature imprimée accompagnée d’un prénom reste chaleureuse.</p>`
  }
];

export const readTime = a => Math.max(2, Math.round(a.contenu.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length / 200)) + ' min de lecture';
