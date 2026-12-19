/*
 * Paint with motion · visitor-facing words (English) used by room.js. The room's
 * fixed labels and its explanation dialog live in index.html (data-t="motion.*"
 * and "why.*"), so they are translated through the 'page' scope instead.
 */
Wonderlattice.defineText('motion', 'en', {
  invitations: {
    emblem: [
      'What would your name look like as a flower?',
      'Count the letters in a name. Try that many petals with the two turning arms. Choose a pen reach that suits the person and send them the flower without the name.',
      'I want ____ petals.',
    ],
    wallpaper: [
      'Can a single line furnish a room?',
      'Save a drawing. Put four copies in a square and turn two of them. Which part would you crop to make wallpaper for a place you’ve dreamed of?',
      'The wallpaper is for ____.',
    ],
    twins: [
      'Can you draw twins with different personalities?',
      'Keep the rotation fixed. Give one twin a short pen reach and the other a long one. Name them before you show them to someone.',
      'One twin is unusually ____.',
    ],
    minute: [
      'What could be hiding a tenth of a turn away?',
      'Finish a pattern with a whole number for the inner rotation. Change that number by 0.1 and pause halfway through the new drawing. Choose a detail to sketch before it vanishes into the weave.',
      'I want to catch a shape like ____.',
    ],
    dance: [
      'Could two hands dance this line?',
      'Show the arms and slow them down. Trace one turn with your elbow and let your wrist do the other. Invent a dramatic ending for the pen.',
      'The last gesture should feel like ____.',
    ],
    sky: [
      'Where is the constellation in your drawing?',
      'Pause a curve with crossings. Mark five crossings on paper, hide the curve and join the dots your own way. What story gave this constellation its name?',
      'My constellation is named after ____.',
    ],
  },
  eyebrow: 'GEOMETRY',
  name: 'Paint with motion',
  tagline: 'Two turning arms and a pen draw flowers, stars, and weaves.',

  presets: [
    {
      name: 'Wildflower',
      note: 'Six petals, one line',
      nudge: 'Try changing −5 to −5.1. A tiny shift gives the flower a very different future.',
    },
    {
      name: 'Silken orbit',
      note: 'A loop inside a loop',
      nudge: 'Turn on the moving arms. Watch how each simple circle adds to the other.',
    },
    {
      name: 'Starling',
      note: 'A soft-edged star',
      nudge: 'Move the pen reach toward 50%. Watch the soft corners turn into deep loops.',
    },
    {
      name: 'Woven light',
      note: 'Take the long way round',
      nudge: 'Use “Trace it all” to reveal the full weave. Then try −4 for a simpler relative.',
    },
    {
      name: 'Almost a circle',
      note: 'A tiny change, a long story',
      nudge: 'Two almost-matching speeds slowly drift apart. Trace it all to see their whole reunion.',
    },
    {
      name: 'Ribbons',
      note: 'Find the hidden rhythm',
      nudge: 'Try a different starting angle. The rhythm stays the same while the drawing turns.',
    },
  ],
  paletteNames: ['Aurora', 'Ember', 'Glacier', 'Moonlight'],

  names: { own: 'Your own orbit', surprise: 'A happy accident', shared: 'A shared orbit' },
  nudges: {
    whole: 'Try nudging the rotation away from a whole number. Watch the path take a longer way home.',
    traceAll: 'Try “Trace it all” to see the entire pattern. Every setting here eventually closes its loop.',
    surprise: 'Something new, just for you. Change one thing and see where it leads.',
    shared: 'Someone left you a pattern. Try changing one thing to make it yours.',
    revisit: 'A familiar pattern can still have a surprise. Change one thing and look again.',
  },

  status: {
    complete: 'The loop is complete',
    oneTurn: 'One turn. A whole world.',
    turns: (n) => `${n} outer turns to reunite`,
  },
  explainStill: 'The inner arm holds its direction while the outer arm turns. The pen traces a shifted circle.',
  explain: (k, outer, inner, opposite) =>
    `At ${k}×, both arms return to their starting positions after ${outer} outer ${outer === 1 ? 'turn' : 'turns'} and ${inner} inner ${inner === 1 ? 'turn' : 'turns'}. ${opposite ? 'They turn in opposite directions.' : 'They turn in the same direction.'}`,

  play: { pause: 'Pause', play: 'Play', replay: 'Replay' },
  focus: { enter: 'Enter focus view', leave: 'Leave focus view', title: 'Focus view' },
  rotationRange: 'Choose a rotation between −10 and 10.',
  saved: 'Your drawing is ready to save.',
  saveFailed: 'The image could not be saved. Please try again.',
  shareText: (k, r, p, ink) =>
    `Wonderlattice · Paint with motion\nInner rotation: ${k}×\nPen reach: ${r}%\nStarting angle: ${p}°\nInk: ${ink}`,
  linkCopied: 'Pattern link copied.',
  settingsCopied: 'Pattern settings copied.',
  linkDescription: 'Copy this link to reopen the same pattern.',
  settingsDescription: 'Copy these settings to recreate your pattern.',

  guests: [
    { name: 'Emmy Noether', note: 'A hidden symmetry can reveal something that never changes.' },
    { name: 'Leonhard Euler', note: 'Circles and exponentials share a rather elegant dance.' },
  ],
});
