/* La route droite qui paraît courbe · les mots vus par le visiteur (fr). */
Wonderlattice.defineText('maps', 'fr', {
  invitationContext:
    'Deux avions volent à la même vitesse. Sur une carte plate, l’itinéraire le plus court autour de la Terre peut ressembler à un détour.',
  invitations: {
    postcard: [
      'Mêmes épingles. Deux vacances différentes.',
      'Choisissez « De Madrid à Pékin » et dessinez les deux routes sur une carte postale. Donnez à la ligne lumineuse et à la ligne en pointillés des paysages, des goûters et des surprises différents.',
      'Dommage que vous ne soyez pas là, mais avant tout, parlons de ____.',
    ],
    sticker: [
      'Envoyez une gommette au nord et regardez-la enfler.',
      'Choisissez Mercator. Touchez près de l’équateur pour poser une gommette. Faites-la glisser vers le nord. Dessinez une ville où les objets du quotidien grossissent ainsi en montant vers les quartiers nord.',
      'Le temps d’un après-midi, j’offrirais la taille géante à ____.',
    ],
    string: [
      'Un lacet part en exploration.',
      'Collez deux bouts de ruban adhésif sur un ballon. Tendez un lacet de l’un à l’autre en suivant la surface. Ajoutez une troisième étape qui vaut le détour.',
      'Je prendrais volontiers le chemin le plus long s’il passait par ____.',
    ],
    ocean: [
      'Un océan pour tout horizon',
      'Passez au Globe et faites-le glisser jusqu’à voir surtout de l’océan. Placez les épingles sur des rives différentes, appuyez sur « Refaire la course » et inventez une île en chemin.',
      'Mon premier matin sur cette île commence par ____.',
    ],
    arm: [
      'Dessinez une courbe géante. Puis changez de carte.',
      'Choisissez « De New York à Tokyo » et suivez en l’air la ligne lumineuse. Passez à la carte gnomonique. Avec les deux gestes, dirigez un orchestre miniature.',
      'La musique change quand ma main ____.',
    ],
    split: [
      'Où les deux routes se séparent-elles ?',
      'Déplacez les épingles jusqu’à ce que les deux routes se confondent presque. Déplacez encore une épingle. Dessinez une île imaginaire dans l’écart et offrez-lui un port.',
      'Le port de mon île donne sur ____.',
    ],
  },
  eyebrow: 'CARTES',
  name: 'La route droite qui paraît courbe',
  tagline:
    'Pourquoi un avion qui va de New York à Tokyo survole l’Alaska, et pourquoi aucune carte plate ne peut dire toute la vérité.',
  title: 'La route droite qui paraît courbe.',
  subtitle:
    'Deux avions volent de New York à Tokyo à la même vitesse. Celui qui suit la courbe atterrit le premier. Faites glisser les épingles, ou changez de carte.',
  field: 'Géométrie sur une boule · Cartes · Navigation',
  sceneLabel: 'Une seule Terre, quatre images',
  tip: 'Faites glisser une épingle pour la déplacer, ou la carte pour tourner le monde · Touchez la carte pour poser une gommette, faites-en glisser une pour la déplacer · Clavier : 1 et 2 choisissent une épingle, les flèches la déplacent (ou tournent le monde), Échap la relâche, Entrée relance la course',
  actionLabel: 'Refaire la course',
  canvasLabel:
    'Une carte du monde avec deux épingles. Une ligne lumineuse les relie par le plus court chemin à la surface de la Terre, et une ligne en pointillés garde un cap constant à la boussole. Deux avions font la course le long de ces lignes, à la même vitesse.',
  panelEyebrow: 'Choisissez la carte',
  whyLabel: 'Pourquoi la courbe est-elle plus courte ?',
  nudge:
    'Passez à la carte gnomonique. La route courbe devient une ligne droite, et c’est la ligne de cap constant qui se courbe.',
  connection: {
    html: '<strong>Garder les angles, perdre les tailles.</strong> La carte de Mercator garde rond chaque petit cercle, même quand elle l’agrandit beaucoup. Les fonctions de « Courber le plan » en font autant : elles courbent une image et gardent ses minuscules angles.',
    label: 'Courber le plan',
  },

  presets: [
    { name: 'De New York à Tokyo', note: 'Le plus court chemin passe au-dessus de l’Alaska.' },
    {
      name: 'De Madrid à Pékin',
      note: 'Toutes deux vers 40° N, et pourtant le plus court chemin monte jusqu’à 59° N.',
    },
    { name: 'Le Groenland au régime', note: 'Des gommettes identiques, et le Groenland déplacé en Afrique.' },
  ],
  yourOwn: 'Votre trajet',
  cities: {
    newYork: 'New York',
    tokyo: 'Tokyo',
    madrid: 'Madrid',
    beijing: 'Pékin',
    london: 'Londres',
    losAngeles: 'Los Angeles',
  },
  pin: (n) => `${n}`,

  // Les nombres arrivent déjà écrits dans la langue de la page.
  km: (n) => `${n} km`,
  north: (x) => `${x}° N`,
  south: (x) => `${x}° S`,
  percent: (x) => `${x} %`,
  times: (x) => `×${x}`,

  truths: [
    'Sur la carte de Mercator, un cap constant est une ligne droite.',
    'Sur le globe, le plus court chemin est une ficelle bien tendue.',
    'Sur la carte gnomonique, tout plus court chemin est une ligne droite.',
    'Sur une carte à aires égales, chaque gommette couvre la même aire.',
  ],
  key: {
    arc: (km) => `Plus court chemin : ${km}`,
    rhumb: (km) => `Cap constant : ${km}`,
  },
  flying: 'Deux avions, la même vitesse…',
  first: (km) => `La courbe atterrit d’abord : ${km} de moins`,
  saves: (km, percent) => `Au plus court : ${km} de moins (${percent})`,
  same: 'Ici, les deux routes se confondent.',
  greenlandName: 'Groenland',
  greenlandLabel: (x) => `Groenland ${x}`,

  viewLabel: 'Carte',
  views: ['Mercator', 'Globe', 'Gnomonique', 'Aires égales'],
  viewHints: [
    'La carte de Mercator, de 1569 : un cap constant y est une ligne droite.',
    'La Terre comme une boule : rien n’est étiré, mais on n’en voit que la moitié.',
    'Tout plus court chemin est une ligne droite, mais moins de la moitié du monde y tient.',
    'La carte de Gall–Peters : chaque lieu garde son aire réelle.',
  ],
  readout: {
    arc: 'Plus court chemin (grand cercle)',
    rhumb: 'Cap constant (loxodromie)',
    greenland: 'La copie du Groenland est dessinée',
  },
  rule: (percent) => `Le plus court chemin est ${percent} plus court.`,
  reaches: (lat) => `En chemin, il atteint ${lat}.`,
  trueSize: (x) => `${x} sa taille réelle`,
  atTrueSize: 'à sa taille réelle',
  stickerRules: [
    'Mercator dessine les aires 1 ÷ cos²(latitude) fois trop grandes : ×4 à 60°, ×33 à 80°.',
    'Sur le globe, rien n’est étiré : les gommettes ne font que basculer en approchant du bord.',
    'Plus on s’éloigne du centre, plus la carte gnomonique dessine les choses en grand.',
    'Des aires égales, mais des formes écrasées : près des pôles, larges et plates.',
  ],
  stickers: 'Des gommettes identiques partout dans le monde',
  stickersHint:
    'Chacune couvre la même aire de la Terre. Touchez la carte pour en poser une ; faites-en glisser une pour la déplacer.',
  status: (km) => `${km} par le plus court chemin`,
  dropped: (lat, x) => `Une gommette à ${lat}, dessinée ${x} sa taille réelle.`,
  droppedGlobe: 'Une gommette sur le globe, à sa taille réelle.',
  picked: (n) => `Épingle ${n} : les flèches la déplacent. Échap la relâche.`,
  letGo: 'Les flèches tournent le monde.',

  guests: [
    {
      name: 'Gérard Mercator',
      note: 'En 1569, il a dessiné une carte du monde sur laquelle le cap constant d’un marin est une ligne droite.',
    },
    {
      name: 'Pedro Nunes',
      note: 'Il a montré qu’un navire qui garde un cap constant ne suit pas un grand cercle, mais une courbe qui s’enroule en spirale vers le pôle.',
    },
    {
      name: 'Nicolas Auguste Tissot',
      note: 'En 1859 et en 1871, il a montré comment voir les étirements d’une carte, en y dessinant de minuscules cercles pris sur le globe.',
    },
  ],

  insight: {
    title: 'Pourquoi la courbe est-elle plus courte ?',
    html: `<p>Sur une boule, le plus court chemin entre deux lieux suit un <strong>grand cercle</strong> : là où la boule rencontre un plan qui passe par son centre, comme l’équateur. Tendez une ficelle entre New York et Tokyo sur un globe : elle part vers le nord-ouest, passe au-dessus du Canada et de l’Alaska, puis redescend vers le Japon. Cela fait environ 10 850 km. En gardant un cap constant tout du long, comme le fait la ligne en pointillés, il faut environ 12 790 km.</p>
<div class="insight-visual">plus court chemin : un grand cercle · droit sur Mercator : un cap constant</div>
<h3>Pourquoi la route courte paraît longue</h3>
<p>La carte de Mercator étire tout ce qui est près des pôles, si bien que la partie nord de la courbe est dessinée bien plus longue qu’elle ne l’est. La ligne en pointillés garde un cap constant à la boussole : elle croise tous les méridiens sous le même angle. On l’appelle une loxodromie. Gérard Mercator a construit sa carte en 1569 pour que les loxodromies y soient droites, ce qui en a fait une carte superbe pour les marins : on trace une ligne droite, on lit son angle, et on tient ce cap à la boussole. Mais une ligne droite sur sa carte n’est presque jamais le plus court chemin.</p>
<h3>Une carte où les plus courts chemins sont droits</h3>
<p>La carte gnomonique projette le globe depuis son centre sur une feuille plate qui le touche. Tout grand cercle est dans un plan qui passe par le centre, et ce plan coupe la feuille suivant une ligne droite : tout plus court chemin est donc dessiné droit. Le prix à payer est un étirement énorme, et moins de la moitié du monde y tient. Les navigateurs utilisaient les deux : ils traçaient la route en ligne droite sur une carte gnomonique, puis reportaient ses points sur une carte de Mercator pour tenir leur cap.</p>
<h3>Aucune carte plate ne dit toute la vérité</h3>
<p>En 1827, Carl Friedrich Gauss a démontré que la courbure d’une boule appartient à la surface elle-même (son <em>Theorema Egregium</em>, le « théorème remarquable ») : aucun morceau de boule ne peut donc être mis à plat sans être étiré. Toute carte plate du monde déforme quelque chose. Une carte peut garder tous les angles, comme celle de Mercator, ou toutes les aires, comme la carte de Gall–Peters ici (et d’autres, comme celle de Mollweide ou la carte Equal Earth), mais jamais les deux, et aucune ne garde toutes les distances. En 1859 et en 1871, Nicolas Auguste Tissot a montré comment le voir, en dessinant sur la carte de petits cercles identiques pris sur le globe : sur une carte qui garde les angles, ils restent ronds mais changent de taille ; sur une carte qui garde les aires, ils gardent leur taille mais s’écrasent. Les gommettes de cette salle sont ses cercles.</p>
<details><summary>Le Groenland et l’Afrique</summary><p>Le Groenland couvre environ 2,17 millions de km², et l’Afrique environ 30,4 millions de km², quatorze fois plus. Sur la carte de Mercator, ils paraissent à peu près de la même taille, car elle dessine les aires 1 ÷ cos²(latitude) fois trop grandes : quatre fois à 60°, environ douze fois à 73°, vers le milieu du Groenland. Déplacée à l’équateur, sa copie rétrécit jusqu’à sa taille réelle : à peu près celle de la République démocratique du Congo.</p></details>
<details><summary>Les mathématiques, si le cœur vous en dit</summary><p>Sur une boule de rayon R, la distance le long du grand cercle entre les latitudes φ₁, φ₂ et les longitudes λ₁, λ₂ vaut R × Δσ, où hav(Δσ) = hav(Δφ) + cos φ₁ cos φ₂ hav(Δλ) et hav(x) = sin²(x/2). Une loxodromie a pour longueur R × √(Δφ² + q²Δλ²), avec q = Δφ ÷ Δψ, où Δψ est la variation de ln tan(45° + φ/2), qui est exactement la hauteur au-dessus de l’équateur sur la carte de Mercator : voilà pourquoi les loxodromies y sont droites. La salle prend R = 6 371 km. Ses tests vérifient ses distances par un calcul indépendant, et que le plus court chemin tombe bien sur la ligne droite de la carte dans la vue gnomonique.</p>
<p>Mercator n’a pas publié la façon dont il a construit sa carte. Edward Wright a publié en 1599 les premières tables précises pour la dessiner. Pedro Nunes avait décrit les loxodromies plus tôt, au seizième siècle. La projection gnomonique passe pour la plus ancienne de toutes : elle a peut-être servi à dessiner des cartes du ciel dans la Grèce antique.</p></details>
<h3>Ce que cette salle laisse de côté</h3>
<p>Ici, la Terre est une boule parfaite. La vraie est légèrement aplatie, et les distances y diffèrent de celles-ci d’environ 0,5 % au plus. Les vrais vols restent près du grand cercle sans le suivre exactement : ils tiennent compte des vents, du contrôle aérien et des règles de sécurité. Les côtes sont simplifiées, et les îles de moins de 5 000 km² sont laissées de côté. La carte de Mercator part à l’infini aux pôles : ici, elle s’arrête à 85°. La carte de Mercator n’est pas une erreur : elle a été faite pour la navigation, elle remplit bien ce rôle, et une de ses versions (« Web Mercator ») sert encore aux cartes en ligne, où zoomer sur une petite région compte plus que comparer les continents.</p>
<p>Données cartographiques : Natural Earth (domaine public).</p>
<div class="sources"><a class="source-link" href="https://en.wikipedia.org/wiki/Great-circle_distance" target="_blank" rel="noopener">Distance du grand cercle (Wikipédia, en anglais)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Rhumb_line" target="_blank" rel="noopener">Loxodromie (Wikipédia, en anglais)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Mercator_projection" target="_blank" rel="noopener">Projection de Mercator (Wikipédia, en anglais)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Gnomonic_projection" target="_blank" rel="noopener">Projection gnomonique (Wikipédia, en anglais)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Gall%E2%80%93Peters_projection" target="_blank" rel="noopener">Projection de Gall–Peters (Wikipédia, en anglais)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Tissot%27s_indicatrix" target="_blank" rel="noopener">Indicatrice de Tissot (Wikipédia, en anglais)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Theorema_Egregium" target="_blank" rel="noopener">Theorema Egregium (Wikipédia, en anglais)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Greenland" target="_blank" rel="noopener">Groenland (Wikipédia, en anglais)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Africa" target="_blank" rel="noopener">Afrique (Wikipédia, en anglais)</a><a class="source-link" href="https://pubs.usgs.gov/pp/1395/report.pdf" target="_blank" rel="noopener">J. P. Snyder, Map Projections: A Working Manual (USGS, 1987, en anglais)</a><a class="source-link" href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth (en anglais)</a><a class="source-link" href="https://mathshistory.st-andrews.ac.uk/Biographies/Mercator_Gerardus/" target="_blank" rel="noopener">Gérard Mercator (MacTutor, en anglais)</a><a class="source-link" href="https://mathshistory.st-andrews.ac.uk/Biographies/Nunes/" target="_blank" rel="noopener">Pedro Nunes (MacTutor, en anglais)</a></div>`,
  },
});
