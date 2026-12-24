Wonderlattice.defineText('motion', 'fr', {
  invitationContext:
    'Un stylo est fixé au bout de deux bras qui tournent. Leurs longueurs et leurs vitesses façonnent les courbes qu’il trace.',
  invitations: {
    emblem: [
      'À quoi ressemblerait votre prénom en fleur ?',
      'Partez de « Fleur des champs ». Réglez la rotation intérieure sur −3, puis −4. Comptez les pétales. Essayez d’en obtenir un par lettre d’un surnom. Ajustez la portée du stylo pour donner du caractère à votre fleur.',
      'Je voudrais que ma fleur évoque ____.',
    ],
    wallpaper: [
      'Du papier peint pour un lieu dont vous avez rêvé',
      'Encadrez du bout des doigts un fragment de votre dessin. Imaginez ce motif répété sur tout un mur. Où aimeriez-vous vous réveiller devant ce décor ?',
      'Le papier peint est destiné à ____.',
    ],
    twins: [
      'Pouvez-vous dessiner des jumeaux de caractères différents ?',
      'Gardez la même rotation. Raccourcissez la portée du stylo pour l’un et allongez-la pour l’autre. Nommez-les avant de les présenter à quelqu’un.',
      'L’un des jumeaux est très ____.',
    ],
    minute: [
      'Attrapez une forme avant qu’elle disparaisse.',
      'Réglez la rotation intérieure sur −3 et terminez le dessin. Essayez −3,1 et faites une pause dès qu’une forme vous plaît. Tracez son contour en l’air.',
      'J’ai attrapé une forme qui évoque ____.',
    ],
    dance: [
      'Comment danser cette ligne ?',
      'Affichez les bras et ralentissez-les. Tracez un tour avec le coude et l’autre avec le poignet. Inventez un final spectaculaire pour le stylo.',
      'Le dernier geste doit évoquer ____.',
    ],
    sky: [
      'Où se cache une constellation dans votre dessin ?',
      'Arrêtez une courbe qui se recoupe. Marquez cinq croisements sur du papier, cachez la courbe et reliez les points à votre guise. Quelle histoire a donné son nom à cette constellation ?',
      'Ma constellation porte le nom de ____.',
    ],
  },
  eyebrow: 'GÉOMÉTRIE',
  name: 'Peindre avec le mouvement',
  tagline: 'Deux bras qui tournent et un stylo dessinent fleurs, étoiles et entrelacs.',
  presets: [
    {
      name: 'Fleur des champs',
      note: 'Six pétales, un seul trait',
      nudge: 'Essayez de passer de −5 à −5.1. Un tout petit écart donne à la fleur un tout autre avenir.',
    },
    {
      name: 'Orbite de soie',
      note: 'Une boucle dans une boucle',
      nudge: 'Affichez les bras en mouvement. Regardez comment chaque cercle simple s’ajoute à l’autre.',
    },
    {
      name: 'Étoilée',
      note: 'Une étoile aux bords adoucis',
      nudge: 'Rapprochez la portée du stylo de 50 %. Regardez les coins arrondis se changer en boucles profondes.',
    },
    {
      name: 'Lumière tissée',
      note: 'Le chemin des écoliers',
      nudge: 'Utilisez « Tout tracer » pour révéler l’entrelacs complet. Puis essayez −4 pour un cousin plus simple.',
    },
    {
      name: 'Presque un cercle',
      note: 'Un petit changement, une longue histoire',
      nudge: 'Deux vitesses presque égales se décalent lentement. Tracez tout pour voir leurs retrouvailles complètes.',
    },
    {
      name: 'Rubans',
      note: 'Trouver le rythme caché',
      nudge: 'Essayez un autre angle de départ. Le rythme reste le même pendant que le dessin tourne.',
    },
  ],
  paletteNames: ['Aurore', 'Braise', 'Glacier', 'Clair de lune'],
  names: {
    own: 'Votre propre orbite',
    surprise: 'Un heureux hasard',
    shared: 'Une orbite partagée',
  },
  nudges: {
    whole:
      'Essayez une rotation légèrement différente d’un nombre entier. Regardez le tracé prendre un plus long chemin pour revenir.',
    traceAll: 'Essayez « Tout tracer » pour voir le motif entier. Ici, chaque réglage finit par refermer sa boucle.',
    surprise: 'Quelque chose de nouveau, rien que pour vous. Changez une chose et voyez où cela mène.',
    shared: 'Quelqu’un vous a laissé un motif. Changez une chose pour vous l’approprier.',
    revisit: 'Un motif familier peut encore réserver une surprise. Changez une chose et regardez à nouveau.',
  },
  status: {
    complete: 'La boucle est bouclée',
    oneTurn: 'Un tour. Tout un monde.',
    turns: (n) => `${n} ${n === 1 ? 'tour extérieur' : 'tours extérieurs'} avant les retrouvailles`,
  },
  explainStill:
    'Le bras intérieur garde sa direction pendant que le bras extérieur tourne. Le stylo trace un cercle décalé.',
  explain: (k, outer, inner, opposite) =>
    `À ${k}×, les deux bras reviennent à leur position de départ après ${outer} ${outer === 1 ? 'tour' : 'tours'} du bras extérieur et ${inner} ${inner === 1 ? 'tour' : 'tours'} du bras intérieur. ${opposite ? 'Ils tournent en sens opposés.' : 'Ils tournent dans le même sens.'}`,
  play: {
    pause: 'Pause',
    play: 'Lecture',
    replay: 'Rejouer',
  },
  focus: {
    enter: 'Agrandir le dessin',
    leave: 'Quitter la vue agrandie',
    title: 'Vue agrandie',
  },
  rotationRange: 'Choisissez une rotation entre −10 et 10.',
  saved: 'Votre dessin est prêt à être enregistré.',
  saveFailed: 'L’image n’a pas pu être enregistrée. Veuillez réessayer.',
  shareText: (k, r, p, ink) =>
    `Wonderlattice · Peindre avec le mouvement\nRotation intérieure : ${k}×\nPortée du stylo : ${r} %\nAngle de départ : ${p}°\nEncre : ${ink}`,
  linkCopied: 'Lien du motif copié.',
  settingsCopied: 'Réglages du motif copiés.',
  linkDescription: 'Copiez ce lien pour retrouver le même motif.',
  settingsDescription: 'Copiez ces réglages pour recréer votre motif.',
  guests: [
    {
      name: 'Emmy Noether',
      note: 'Une symétrie cachée peut révéler quelque chose qui ne change jamais.',
    },
    {
      name: 'Leonhard Euler',
      note: 'Les cercles et les exponentielles partagent une danse plutôt élégante.',
    },
  ],
});
