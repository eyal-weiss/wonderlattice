// Related experiments. Each path connects adjacent rooms in both directions.
// Forward links come first, so a visitor following fresh suggestions can take a long walk.
(() => {
  'use strict';
  const W = Wonderlattice;
  const paths = [
    'motion waves phases',
    'phases voltage',
    'voltage beam truss blocks arch',
    'arch wheels',
    'wheels rollers',
    'rollers plane globe ribbon',
    'ribbon cube',
    'cube sudoku floor tiles',
    'tiles loom',
    'loom storm secret pools',
    'pools treasure',
    'treasure shots sample regress',
    'regress stopping dice parrondo',
    'parrondo traffic matching cheaters flock',
    'flock handshakes fireflies',
    'fireflies rhythm stairs',
    'stairs shower',
    'shower weather billiards julia',
    'julia chaos galton needles',
    'needles hotel gasket',
    'gasket sunflower',
    'sunflower dragon',
    'dragon compress fingerprint',
    'fingerprint heart',
    'heart motion',
    'waves stairs',
    'flavours sample',
    'flavours handshakes',
    'traffic cake matching',
    'globe maps plane',
  ];
  const links = paths.flatMap((path) => {
    const ids = path.split(' ');
    const topic = ids.slice(0, 2).join('_');
    return ids.slice(1).map((to, i) => ({ from: ids[i], to, topic }));
  });
  W.related = (id, seen = new Set()) => {
    const choices = [
      ...links.filter((l) => l.from === id),
      ...links.filter((l) => l.to === id).map((l) => ({ ...l, to: l.from, from: id })),
    ].filter((l) => W.room(l.to) && W.published(l.to));
    return choices.sort((a, b) => Number(seen.has(a.to)) - Number(seen.has(b.to)));
  };
})();
