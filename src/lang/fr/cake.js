/* Tout le monde a la plus grosse part · les mots vus par le visiteur (fr). */
// Ce que reçoit chaque personne est sa « part » ; un « morceau » est un tronçon entier du gâteau, un « bout » un petit
// morceau d’une part, et ce que Ben enlève de son morceau est « la rognure ».
Wonderlattice.defineText('cake', 'fr', {
  invitationContext:
    'Dans cet exemple, trois personnes ont des goûts si différents que chacune peut recevoir une part qui vaut à ses yeux plus de la moitié du gâteau.',
  invitations: {
    snack: [
      'Inventez un goûter qui mérite des négociations',
      'Dessinez une longue gourmandise à trois garnitures. Inventez trois personnes qui aiment chacune une partie différente. Marquez deux coupes et donnez une part à chacun.',
      'La part que je défendrais poliment contient ____.',
    ],
    handoff: [
      'Vous voilà diplomate du gâteau',
      'Choisissez « Morceaux égaux ». Touchez un morceau pour le passer à la personne suivante. Trouvez une nouvelle distribution et plaidez sa cause en une phrase.',
      'En cas de protestation, mon offrande de paix sera ____.',
    ],
    tastes: [
      'Empruntez les papilles de quelqu’un d’autre',
      'Déplacez « À quel point leurs goûts diffèrent », puis choisissez « Découpe équitable ». Imaginez un mini-menu pour la personne qui a eu le morceau le plus court.',
      'Le plus minuscule dessert de mon menu a un goût de ____.',
    ],
    drama: [
      'Un scandale pâtissier d’une grande politesse',
      'Choisissez « Plus de la moitié chacun ». Faites glisser un couteau jusqu’à ce que quelqu’un envie son voisin. Commentez la scène comme à la télé, dans une émission de cuisine.',
      'Pour sauver la fête, je m’empresserais de ____.',
    ],
    method: [
      'Qu’en dirait l’arbitre ?',
      'Choisissez « Montrez-moi une méthode ». Avant d’appuyer sur « Étape suivante », inventez une réplique pour l’un des trois amis.',
      'Juste avant la coupe suivante, quelqu’un chuchote « ____ ».',
    ],
    treaty: [
      'C’est trois fourchettes à un sommet pour la paix',
      'Avant de partager un goûter, réel ou imaginaire, laissez chacun nommer sa partie préférée. En solo, parlez au nom de votre moi du matin, de l’après-midi et de minuit.',
      'J’échangerais volontiers la plus grosse part contre ____.',
    ],
  },
  eyebrow: 'PARTAGE ÉQUITABLE',
  name: 'Tout le monde a la plus grosse part',
  tagline: 'Un gâteau, trois goûts. Coupez-le bien, et chacun pense avoir reçu plus de la moitié.',
  title: 'Tout le monde a la plus grosse part.',
  subtitle:
    'Trois personnes, trois goûts, un gâteau. Des morceaux égaux font deux envieux. La bonne découpe donne à chacun plus de la moitié, selon son propre goût.',
  field: 'Théorie des jeux · Partage équitable · L’intuition trompée',
  sceneLabel: '3 personnes · 1 gâteau',
  sceneName: 'Bien couper',
  tip: 'Faites glisser un couteau · Touchez un morceau pour le passer à la personne suivante · Clavier : ← → déplacent un couteau, ↑ ↓ changent de couteau, Entrée échange les morceaux voisins',
  actionLabel: 'Montrez-moi une méthode',
  nextLabel: 'Étape suivante',
  doneLabel: 'Retour à mon gâteau',
  canvasLabel:
    'En haut, trois personnes, Ada, Ben et Cléo, chacune avec un anneau qui montre ce que vaut chaque morceau à ses yeux. Au milieu, un long gâteau au chocolat, à la fraise et à la vanille, et deux couteaux à faire glisser. En bas, une bande par personne, qui brille là où elle aime le plus le gâteau.',
  panelEyebrow: 'Des parts équitables',
  whyLabel: 'Comment chacun peut-il avoir plus ?',
  nudge:
    'Faites glisser les couteaux jusqu’à ce que plus personne ne fasse la moue. Puis distribuez les morceaux autrement. Qui devrait recevoir le morceau le plus court ?',
  connection: {
    html: '<strong>Équitable sans arbitre.</strong> Ici, personne n’envie le morceau de personne. Dans « Qui demande gagne », personne ne préférerait changer de partenaire, et pourtant, savoir qui demande en premier compte encore.',
    label: 'Visiter « Qui demande gagne »',
  },

  presets: [
    { name: 'Plus de la moitié chacun', note: 'Des morceaux inégaux, trois personnes ravies.', badge: '★' },
    { name: 'Morceaux égaux', note: 'Trois longueurs égales, distribuées dans l’ordre.', badge: '=' },
    { name: 'Mêmes goûts', note: 'Alors un tiers chacun, on ne fait pas mieux.', badge: '⅓' },
  ],

  people: ['Ada', 'Ben', 'Cléo'],
  flavours: ['chocolat', 'fraise', 'vanille'],
  fair: 'Découpe équitable',
  taste: 'À quel point leurs goûts diffèrent',
  tasteHint: 'À 0 %, tous les trois aiment autant chaque partie du gâteau.',

  // Drawn on the picture: keep them short.
  labels: {
    length: 'Longueur',
    ofCake: (p) => `${p} % du gâteau`,
    percent: (p) => `${p} %`,
    tastes: 'Goûts',
    trimming: 'Rognure',
  },
  headline: {
    envies: (a, b) => `${a} envie ${b}`,
    half: 'Chacun croit avoir plus de la moitié !',
    third: 'Chacun croit avoir plus d’un tiers !',
    fair: 'Personne n’envie personne.',
  },

  readout: {
    title: 'Chaque part, au goût de qui la reçoit',
    share: (name, p) => `${name} ${p} %`,
    none: 'Personne n’envie personne.',
    envies: (a, b) => `${a} envie ${b}.`,
  },

  status: {
    smallest: (p) => `Plus petite part : ${p} %`,
    step: (k, n) => `Étape ${k} sur ${n}`,
  },

  // The method, step by step: Ada cuts, Ben trims, Cleo chooses first.
  tour: [
    'D’abord à deux. Ada coupe le gâteau en deux morceaux qui se valent pour elle.',
    'Ben prend le morceau qu’il préfère. Ada reçoit l’autre, qui vaut exactement la moitié pour elle. Je coupe, tu choisis : personne n’envie personne.',
    'Maintenant à trois. Ada coupe trois morceaux égaux pour elle, Ben prend son préféré.',
    'Cléo prend le meilleur des deux restants, Ada le dernier. Mais Cléo voulait celui de Ben : elle l’envie.',
    'Une parade, trouvée par John Selfridge puis John Conway. Ada coupe de nouveau trois morceaux égaux pour elle.',
    'Ben rogne son morceau préféré pour qu’il égale son deuxième choix. La rognure attend à côté.',
    'Cléo choisit d’abord. Puis Ben, qui doit prendre le morceau rogné si Cléo le laisse. Ada en reçoit un non rogné.',
    'Personne n’envie encore personne. Ben, qui n’a pas pris le morceau rogné, coupe la rognure en trois bouts égaux pour lui.',
    'Cléo choisit un bout, puis Ada, puis Ben. Cinq coupes en tout, et personne n’envie personne.',
  ],

  guests: [
    {
      name: 'Hugo Steinhaus',
      note: 'En 1944, caché pendant la guerre, j’ai demandé comment partager un gâteau pour que chacune des n personnes reçoive au moins 1/n selon son propre jugement. J’ai trouvé un moyen pour trois ; Stefan Banach et Bronisław Knaster en ont trouvé un pour n’importe quel nombre.',
    },
    {
      name: 'John Horton Conway',
      note: 'Vers 1960, John Selfridge a trouvé comment partager un gâteau entre trois personnes sans la moindre envie, en cinq coupes. Plus tard, j’ai trouvé la même méthode de mon côté. Aucun de nous deux ne l’a publiée.',
    },
  ],

  insight: {
    title: 'Comment chacun peut-il avoir plus ?',
    html: `<p>Chacun juge le gâteau selon son propre goût. Sur l’écran d’ouverture, le morceau d’Ada vaut 56 % du gâteau entier aux yeux d’Ada, celui de Cléo vaut 56 % aux yeux de Cléo, et celui de Ben 56 % aux yeux de Ben. Ensemble, cela fait plus de 100 %, car chacun compte dans une monnaie différente : la fraise que Cléo adore vaut peu pour Ada, donc la donner à Cléo ne coûte presque rien à Ada. Équitable ne veut pas forcément dire égal. Le morceau de Cléo est le plus court des trois.</p>
<div class="insight-visual">Ada : 56 % au goût d’Ada · Cléo : 56 % au goût de Cléo · Ben : 56 % au goût de Ben</div>
<h3>Deux mots pour « équitable »</h3>
<p><strong>Proportionnel</strong> : à trois, chacun reçoit au moins un tiers, selon son propre goût. <strong>Sans envie</strong> : personne ne préférerait la part d’un autre. Quand tout le gâteau est distribué, « sans envie » est le plus exigeant des deux : si votre part vaut à vos yeux au moins autant que chacune des deux autres, elle vaut au moins un tiers. Dès que les goûts de deux personnes diffèrent un peu, il existe un partage qui donne à chacun plus de 1/n (Dubins et Spanier, 1961 ; Woodall a donné une façon de le découper en 1986), même si ses parts peuvent être faites de plusieurs bouts. Avec les mêmes goûts, un tiers chacun, on ne fait pas mieux.</p>
<h3>Je coupe, tu choisis</h3>
<p>À deux, l’un coupe le gâteau en deux morceaux égaux à ses yeux, et l’autre choisit. Celui qui coupe reçoit exactement la moitié selon son goût, et celui qui choisit au moins la moitié : aucun n’envie l’autre. À trois, cela ne marche plus : celui qui choisit en second peut vouloir le morceau déjà pris. Hugo Steinhaus a demandé en 1944 comment partager à trois ou plus ; sa méthode, et celle de Banach et Knaster, donnent à chacun au moins 1/n, mais ne l’empêchent pas d’envier.</p>
<h3>L’astuce de la rognure</h3>
<p>John Selfridge a trouvé une méthode pour trois vers 1960, et John Conway l’a retrouvée de son côté plus tard ; aucun des deux ne l’a publiée. Ben rogne son morceau préféré pour qu’il vaille autant que son deuxième préféré : quoi que prenne Cléo, il reste à Ben l’un de ses préférés. Ada estime chaque morceau non rogné à un tiers, et il lui en reste toujours un : elle n’envie donc personne. Puis on partage la rognure. Ada n’envie jamais celui qui a pris le morceau rogné : ce morceau et toute la rognure réunis ne valent qu’un tiers à ses yeux. Il faut au plus cinq coupes, et deux des parts sont faites de deux bouts.</p>
<h3>Ce que cette salle garde simple</h3>
<p>Le goût de chacun est le même d’un bout à l’autre d’un parfum, et il s’additionne : un morceau vaut la somme de ses parties, et aucune miette ne compte à elle seule (personne ne veut seulement la cerise). Chacun est honnête sur son goût, et une envie de moins d’un demi pour cent n’est pas comptée. La découpe équitable essaie chaque façon de distribuer trois morceaux d’un seul tenant, cherche où les couteaux donnent la même part à tous les trois, et garde la plus grande part sans envie. Ce n’est pas toujours le meilleur partage possible : des parts en plusieurs bouts peuvent faire mieux. Pour trois personnes ou plus, un partage sans envie en morceaux d’un seul tenant existe toujours, mais aucune méthode faite d’un nombre fini de coupes et de questions ne peut toujours le trouver (Stromquist, 2008) ; la salle peut chercher parce qu’elle connaît d’avance le goût de chacun. Pour un nombre quelconque de personnes, Haris Aziz et Simon Mackenzie ont trouvé en 2016 la première méthode sans envie dont le nombre d’étapes est borné, même si cette borne est une tour de six n.</p>
<details><summary>Les mathématiques, si le cœur vous en dit</summary><p>Le gâteau est l’intervalle [0, 1]. Le goût de la personne i est une densité fᵢ ≥ 0 avec ∫₀¹ fᵢ = 1, et un morceau X vaut Vᵢ(X) = ∫_X fᵢ. Ici, fᵢ est constante sur chaque parfum, et le curseur la mélange à un goût uniforme : (1 − m) + m·fᵢ. Pour chaque façon de distribuer les morceaux de gauche, du milieu et de droite aux personnes a, b et c, la découpe équitable résout V_a([0, x]) = V_b([x, y]) = V_c([y, 1]) = t, avec t le plus grand possible, par dichotomie. Sources : H. Steinhaus, “The problem of fair division”, Econometrica 16 (1948) 101–104 ; W. Stromquist, “Envy-free cake divisions cannot be found by finite protocols”, Electron. J. Combin. 15 (2008) R11 ; H. Aziz and S. Mackenzie, “A discrete and bounded envy-free cake cutting protocol for any number of agents”, FOCS 2016.</p></details>
<div class="sources"><a class="source-link" href="https://en.wikipedia.org/wiki/Fair_cake-cutting" target="_blank" rel="noopener">Le partage équitable d’un gâteau (Wikipédia, en anglais)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Selfridge%E2%80%93Conway_procedure" target="_blank" rel="noopener">La procédure de Selfridge–Conway (Wikipédia, en anglais)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Super-proportional_division" target="_blank" rel="noopener">Le partage super-proportionnel (Wikipédia, en anglais)</a><a class="source-link" href="https://www.combinatorics.org/ojs/index.php/eljc/article/view/v15i1r11" target="_blank" rel="noopener">Stromquist 2008 (en anglais)</a><a class="source-link" href="https://arxiv.org/abs/1604.03655" target="_blank" rel="noopener">Aziz et Mackenzie 2016 (en anglais)</a><a class="source-link" href="https://www.quantamagazine.org/new-algorithm-solves-cake-cutting-problem-20161006/" target="_blank" rel="noopener">Quanta Magazine, 2016 (en anglais)</a></div>`,
  },
});
