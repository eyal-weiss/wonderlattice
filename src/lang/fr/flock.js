Wonderlattice.defineText('flock', 'fr', {
  invitations: {
    orchestra: [
      'Quelle musique ferait un vol d’oiseaux si chacun jouait une note ?',
      'Suivez un oiseau. Fredonnez plus aigu quand il monte ou plus fort quand ses voisins se rapprochent. Inventez une seconde voix pour le moment où le groupe se sépare.',
      'La note monte quand un oiseau ____.',
    ],
    memory: [
      'Et si un oiseau se souvenait du virage d’hier ?',
      'Activez les traînées. Copiez un virage sur papier puis dessinez un oiseau qui tourne encore trois temps. Décidez quand son souvenir s’efface.',
      'L’oiseau oublie le virage quand ____.',
    ],
    harbor: [
      'Pouvez-vous guider les oiseaux vers un port imaginaire ?',
      'Choisissez un coin de ciel. Rassemblez-y les oiseaux en trois touches seulement. Dessinez ensuite un port plus difficile à atteindre pour quelqu’un d’autre.',
      'Le port a la forme de ____.',
    ],
    fourth: [
      'Quelle quatrième règle donneriez-vous aux oiseaux ?',
      'Réduisez une règle à zéro et regardez ce qui se dérègle. Dessinez une règle de remplacement qu’un oiseau pourrait suivre en observant seulement deux voisins.',
      'Mes oiseaux prêtent attention à ____.',
    ],
    chorus: [
      'Un groupe peut-il changer de direction sans chef d’orchestre ?',
      'Asseyez-vous en cercle. Chacun tourne lentement un doigt pour indiquer la même direction qu’un voisin. Inventez un signal secret qui ferait courir une vague autour du cercle.',
      'Notre signal secret est ____.',
    ],
    weather: [
      'Comment enfermer un orage dans un vol d’oiseaux ?',
      'Avec les trois règles, créez un ciel agité. Enregistrez-le et changez une seule règle pour faire revenir le calme. Quelle scène ouvrirait votre film ?',
      'Le ciel change quand ____.',
    ],
  },
  eyebrow: 'ÉMERGENCE',
  name: 'Un esprit collectif',
  tagline: 'Pas de chef, juste des voisins : mettez une nuée en mouvement.',
  title: 'Un esprit collectif.',
  subtitle:
    'Chaque oiseau ne regarde que ses voisins les plus proches, et personne ne mène. Changez à quel point ils se suivent et regardez une nuée se former.',
  field: 'Systèmes dynamiques · Émergence',
  sceneLabel: 'Un monde de décisions locales',
  sceneName: 'Le collectif en mouvement',
  tip: 'Touchez ou faites glisser pour guider la nuée · Les flèches déplacent votre point d’influence, Échap le relâche · Les bords se rejoignent',
  actionLabel: 'Disperser la nuée',
  canvasLabel:
    'Une nuée de marques en mouvement. Touchez, faites glisser ou utilisez les flèches pour la guider. Appuyez sur Échap pour la relâcher.',
  panelEyebrow: 'Règles locales',
  whyLabel: 'Qui commande ?',
  nudge:
    'Baissez « Suivre la direction » jusqu’à zéro. Une foule peut-elle rester groupée sans s’accorder sur l’endroit où aller ?',
  connection: {
    html: '<strong>Un motif sans chef d’orchestre.</strong> Ici, toute une nuée naît de petites interactions. Dans « Entendre la forme », une nouvelle forme d’onde naît de l’addition de deux ondes plus simples.',
    label: 'Voir des ondes se combiner',
  },
  presets: [
    {
      name: 'En compagnie',
      note: 'Trouver une direction commune.',
    },
    {
      name: 'Chacun pour soi',
      note: 'Laisser les trajectoires individuelles l’emporter.',
    },
    {
      name: 'Rester proches',
      note: 'Ensemble, sans trop se mettre d’accord.',
    },
  ],
  align: 'Suivre la direction',
  cohesion: 'Rester ensemble',
  separate: 'Garder ses distances',
  influence: 'Votre influence',
  attract: 'Attirer',
  repel: 'Repousser',
  trails: 'Laisser des traînées lumineuses',
  neighbors: 'Montrer un voisinage',
  agreement: 'Accord des directions',
  status: (n) => `${n} décisions individuelles`,
  guests: [
    {
      name: 'John Conway',
      credit: 'Thane Plambeck (recadrée)',
      note: 'Son jeu de la vie crée lui aussi des surprises à partir de minuscules règles locales.',
    },
    {
      name: 'Alan Turing',
      note: 'Son modèle de motifs a montré comment des changements locaux peuvent faire naître taches et rayures.',
    },
  ],
  insight: {
    title: 'Qui commande ?',
    html: `<p>Personne. Chaque marque ne regarde que ses proches voisines et suit trois tendances : éviter la cohue, s’aligner sur leur direction et rester près d’elles.</p>
<div class="insight-visual">Interactions individuelles → mouvement collectif</div>
<h3>Le motif vit entre les individus</h3>
<p>Aucune marque ne connaît la forme d’ensemble de la nuée. Un mouvement cohérent peut émerger parce que chacune réagit à une petite partie du groupe. Votre curseur ajoute une attraction ou une répulsion venue de l’extérieur.</p>
<h3>Un modèle, pas un animal entier</h3>
<p>Ceci est une version simplifiée du modèle Boids de Craig Reynolds. Il rend certaines qualités visuelles des vols d’oiseaux et des bancs de poissons, mais il n’explique pas chaque décision prise par de vrais oiseaux ou de vrais poissons.</p>
<h3>Voir par les yeux d’un seul</h3>
<p>Activez « Montrer un voisinage ». Le cercle indique jusqu’où un individu perçoit les autres ; des traits pointent vers les voisins qui l’influencent. Les bords opposés se rejoignent : un voisin peut donc être proche en passant par un bord.</p>
<details><summary>Que mesure l’« accord » ?</summary><p>On fait la moyenne de tous les vecteurs de direction unitaires, puis on prend la longueur du résultat. Près de 100 %, tout le monde pointe à peu près dans le même sens. Près de zéro, les directions s’annulent pour l’essentiel. C’est une description de la nuée à cet instant, pas un score.</p><p>Chaque étape combine séparation, alignement et cohésion, puis limite la vitesse. Tous les individus se mettent à jour à partir du même état précédent.</p></details>
<div class="sources"><a class="source-link" href="https://www.red3d.com/cwr/boids/index.html" target="_blank" rel="noopener">Craig Reynolds et les Boids (en anglais)</a></div>`,
  },
});
