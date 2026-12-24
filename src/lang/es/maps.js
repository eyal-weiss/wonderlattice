/* El camino recto que parece torcido · palabras para el visitante (es). */
Wonderlattice.defineText('maps', 'es', {
  invitationContext:
    'Dos aviones vuelan a la misma velocidad. En un mapa plano, la ruta más corta alrededor de la Tierra puede parecer un rodeo.',
  invitations: {
    postcard: [
      'Mismos marcadores. Dos vacaciones distintas.',
      'Elige «De Madrid a Pekín» y dibuja las dos rutas en una postal. Dale a la ruta brillante y a la discontinua paisajes, tentempiés y sorpresas diferentes.',
      'Ojalá estuvieras aquí, pero antes deberías saber lo de ____.',
    ],
    sticker: [
      'Manda un adhesivo al norte y míralo inflarse.',
      'Elige el mapa de Mercator. Toca cerca del ecuador para pegar un adhesivo. Arrástralo al norte. Dibuja una ciudad donde los objetos cotidianos crecen así camino a los barrios de arriba.',
      'Por una tarde, haría gigante mi ____.',
    ],
    string: [
      'Un cordón de zapato sale a explorar.',
      'Pon dos trocitos de cinta adhesiva en una pelota. Estira un cordón entre ellos sobre la superficie. Añade una tercera parada que haga que el desvío valga la pena.',
      'Con gusto tomaría el camino largo si pasara por ____.',
    ],
    ocean: [
      'Haz de un océano todo tu horizonte.',
      'Cambia al globo terráqueo y arrastra hasta tener delante casi puro océano. Pon los marcadores en orillas distintas, presiona «Repetir la carrera» e inventa una isla en el camino.',
      'Mi primera mañana en esa isla empieza con ____.',
    ],
    arm: [
      'Dibuja una curva gigante. Luego cambia de mapa.',
      'Elige «De Nueva York a Tokio» y traza la ruta brillante en el aire. Cambia al mapa gnomónico. Usa los dos gestos para dirigir una orquesta diminuta.',
      'La música cambia cuando mi mano ____.',
    ],
    split: [
      '¿Dónde se separan los dos caminos?',
      'Mueve los marcadores hasta que las dos rutas casi se superpongan. Vuelve a mover uno. Dibuja una isla imaginaria dentro del hueco y ponle un puerto.',
      'El puerto de mi isla mira hacia ____.',
    ],
  },
  eyebrow: 'MAPAS',
  name: 'El camino recto que parece torcido',
  tagline:
    'Por qué un avión de Nueva York a Tokio vuela sobre Alaska, y por qué ningún mapa plano puede decir toda la verdad.',
  title: 'El camino recto que parece torcido.',
  subtitle:
    'Dos aviones vuelan de Nueva York a Tokio a la misma velocidad. El que va por la curva aterriza primero. Arrastra los marcadores, o cambia de mapa.',
  field: 'Geometría en una pelota · Mapas · Navegación',
  sceneLabel: 'Una Tierra, cuatro imágenes de ella',
  tip: 'Arrastra un marcador para moverlo, o arrastra el mapa para girar el mundo · Toca el mapa para pegar un adhesivo, arrastra uno para moverlo · Teclas: 1 y 2 eligen un marcador, las flechas lo mueven (o giran el mundo), Esc lo suelta, Enter repite la carrera',
  actionLabel: 'Repetir la carrera',
  canvasLabel:
    'Un mapa del mundo con dos marcadores. Los une una línea brillante por la ruta más corta sobre la Tierra, y una línea discontinua mantiene un mismo rumbo de brújula. Dos aviones compiten por ellas a la misma velocidad.',
  panelEyebrow: 'Elige el mapa',
  whyLabel: '¿Por qué la curva es más corta?',
  nudge:
    'Cambia al mapa gnomónico. La ruta curva se convierte en una línea recta, y la que se curva es la línea de la brújula.',
  connection: {
    html: '<strong>Conservar los ángulos, perder los tamaños.</strong> El mapa de Mercator mantiene redondo cada círculo pequeño, por mucho que lo agrande. Lo mismo hacen las funciones de «Deforma el plano», que deforman una imagen y conservan sus ángulos diminutos.',
    label: 'Deforma el plano',
  },

  presets: [
    { name: 'De Nueva York a Tokio', note: 'El camino más corto pasa sobre Alaska.' },
    { name: 'De Madrid a Pekín', note: 'Las dos cerca de 40°N, pero la ruta más corta sube hasta 59°N.' },
    { name: 'Groenlandia se pone a dieta', note: 'Adhesivos idénticos, y Groenlandia llevada a África.' },
  ],
  yourOwn: 'Tu propia ruta',
  cities: {
    newYork: 'Nueva York',
    tokyo: 'Tokio',
    madrid: 'Madrid',
    beijing: 'Pekín',
    london: 'Londres',
    losAngeles: 'Los Ángeles',
  },
  pin: (n) => `${n}`,

  // Los números llegan ya escritos en el idioma de la página.
  km: (n) => `${n} km`,
  north: (x) => `${x}°N`,
  south: (x) => `${x}°S`,
  percent: (x) => `${x}%`,
  times: (x) => `×${x}`,

  truths: [
    'En el mapa de Mercator, un mismo rumbo es una línea recta.',
    'En el globo terráqueo, la ruta más corta es un hilo bien tenso.',
    'En el mapa gnomónico, toda ruta más corta es una línea recta.',
    'En un mapa de áreas iguales, cada adhesivo cubre la misma área.',
  ],
  key: {
    arc: (km) => `Ruta más corta: ${km}`,
    rhumb: (km) => `Un mismo rumbo: ${km}`,
  },
  flying: 'Dos aviones, la misma velocidad…',
  first: (km) => `La curva aterriza antes: ${km} menos`,
  saves: (km, percent) => `La ruta más corta ahorra ${km} (${percent})`,
  same: 'Aquí las dos rutas son la misma línea.',
  greenlandName: 'Groenlandia',
  greenlandLabel: (x) => `Groenlandia ${x}`,

  viewLabel: 'Mapa',
  views: ['Mercator', 'Globo', 'Gnomónico', 'Áreas iguales'],
  viewHints: [
    'El mapa de Mercator, de 1569: un rumbo de brújula es una línea recta.',
    'La Tierra como una pelota: nada estirado, pero solo se ve la mitad.',
    'Toda ruta más corta es una línea recta, pero cabe menos de medio mundo.',
    'El mapa de Gall–Peters: cada lugar conserva su área real.',
  ],
  readout: {
    arc: 'Ruta más corta (círculo máximo)',
    rhumb: 'Un mismo rumbo (loxodrómica)',
    greenland: 'La copia de Groenlandia se dibuja',
  },
  rule: (percent) => `La ruta más corta es un ${percent} más corta.`,
  reaches: (lat) => `Por el camino llega hasta ${lat}.`,
  trueSize: (x) => `${x} su tamaño real`,
  atTrueSize: 'a su tamaño real',
  stickerRules: [
    'Mercator dibuja las áreas 1 ÷ cos²(latitud) veces más grandes: ×4 a 60°, ×33 a 80°.',
    'En el globo nada se estira: los adhesivos solo se inclinan al acercarse al borde.',
    'Cuanto más lejos del centro, más grandes dibuja las cosas el mapa gnomónico.',
    'Áreas iguales, pero formas aplastadas: cerca de los polos, anchas y planas.',
  ],
  stickers: 'Adhesivos idénticos por todo el mundo',
  stickersHint: 'Cada uno cubre la misma área de la Tierra. Toca el mapa para pegar uno; arrastra uno para moverlo.',
  status: (km) => `${km} por la ruta más corta`,
  dropped: (lat, x) => `Un adhesivo a ${lat}, dibujado ${x} su tamaño real.`,
  droppedGlobe: 'Un adhesivo en el globo, a su tamaño real.',
  picked: (n) => `Marcador ${n}: las flechas del teclado lo mueven. Esc lo suelta.`,
  letGo: 'Las flechas del teclado giran el mundo.',

  guests: [
    {
      name: 'Gerardus Mercator',
      note: 'En 1569 dibujó un mapa del mundo en el que el rumbo fijo de brújula de un marino es una línea recta.',
    },
    {
      name: 'Pedro Nunes',
      note: 'Mostró que un barco que mantiene un mismo rumbo de brújula no sigue un círculo máximo, sino una curva que se acerca al polo en espiral.',
    },
    {
      name: 'Nicolas Auguste Tissot',
      note: 'En 1859 y 1871 mostró cómo ver el estiramiento de un mapa, dibujando sobre él círculos diminutos del globo.',
    },
  ],

  insight: {
    title: '¿Por qué la curva es más corta?',
    html: `<p>En una pelota, el camino más corto entre dos lugares sigue un <strong>círculo máximo</strong>: el corte de la pelota con un plano que pasa por su centro, como el ecuador. Tensa un hilo entre Nueva York y Tokio sobre un globo terráqueo y sale hacia el noroeste, sobre Canadá y Alaska, antes de bajar a Japón. Son unos 10.850 km. Mantener un mismo rumbo de brújula todo el camino, como hace la línea discontinua, lleva unos 12.790 km.</p>
<div class="insight-visual">ruta más corta: un círculo máximo · recta en Mercator: un mismo rumbo de brújula</div>
<h3>Por qué la ruta corta parece larga</h3>
<p>El mapa de Mercator estira todo lo que está cerca de los polos, así que la parte norte de la curva se dibuja mucho más larga de lo que es. La línea discontinua mantiene un mismo rumbo de brújula y cruza todos los meridianos con el mismo ángulo; se llama línea de rumbo, o loxodrómica. Gerardus Mercator construyó su mapa en 1569 para que las líneas de rumbo salieran rectas, y eso lo convirtió en una carta magnífica para los marinos: traza una línea recta, lee su ángulo y navega con la brújula. Pero una línea recta en su mapa casi nunca es el camino más corto.</p>
<h3>Un mapa en el que las rutas más cortas son rectas</h3>
<p>El mapa gnomónico proyecta el globo desde su centro sobre una hoja plana que lo toca. Todo círculo máximo está en un plano que pasa por el centro, y ese plano corta la hoja en una línea recta, así que toda ruta más corta se dibuja recta. El precio es un estiramiento enorme, y cabe menos de medio mundo. Los navegantes usaban los dos: trazaban la ruta como una línea recta en una carta gnomónica y luego copiaban sus puntos en una carta de Mercator para seguir el rumbo.</p>
<h3>Ningún mapa plano dice toda la verdad</h3>
<p>En 1827, Carl Friedrich Gauss demostró que la curvatura de una pelota pertenece a la propia superficie (su <em>Theorema Egregium</em>, el «teorema notable»), así que ningún trozo de una pelota puede aplanarse sin estirarlo. Todo mapa plano del mundo deforma algo. Un mapa puede conservar todos los ángulos, como el de Mercator, o todas las áreas, como el de Gall–Peters de aquí (y otros, como el de Mollweide y el mapa Equal Earth), pero nunca las dos cosas, y ninguno conserva todas las distancias. En 1859 y 1871, Nicolas Auguste Tissot mostró cómo verlo, dibujando en el mapa pequeños círculos idénticos del globo: en un mapa que conserva los ángulos siguen redondos pero cambian de tamaño; en uno que conserva las áreas mantienen su tamaño pero quedan aplastados. Los adhesivos de esta sala son sus círculos.</p>
<details><summary>Groenlandia y África</summary><p>Groenlandia mide unos 2,17 millones de km², y África unos 30,4 millones de km², catorce veces más. En el mapa de Mercator parecen más o menos del mismo tamaño, porque dibuja las áreas 1 ÷ cos²(latitud) veces más grandes: cuatro veces a 60°, unas doce veces a 73°, cerca del centro de Groenlandia. Llevada al ecuador, su copia se encoge hasta su tamaño real: más o menos como la República Democrática del Congo.</p></details>
<details><summary>Las matemáticas, si te apetecen</summary><p>En una pelota de radio R, la distancia de círculo máximo entre las latitudes φ₁, φ₂ y las longitudes λ₁, λ₂ es R × Δσ, donde hav(Δσ) = hav(Δφ) + cos φ₁ cos φ₂ hav(Δλ) y hav(x) = sin²(x/2). Una línea de rumbo mide R × √(Δφ² + q²Δλ²), con q = Δφ ÷ Δψ y Δψ el cambio de ln tan(45° + φ/2), que es exactamente la altura de Mercator sobre el ecuador: por eso las líneas de rumbo salen rectas en su mapa. La sala usa R = 6371 km. Sus pruebas comprueban sus distancias con un cálculo independiente, y que la ruta más corta cae sobre la línea recta del mapa en la vista gnomónica.</p>
<p>Mercator no publicó cómo construyó su mapa. Edward Wright publicó en 1599 las primeras tablas exactas para dibujarlo. Pedro Nunes había descrito las líneas de rumbo antes, en ese mismo siglo XVI. Se cree que la proyección gnomónica es la más antigua de todas, usada quizá para mapas de las estrellas en la antigua Grecia.</p></details>
<h3>Lo que la sala deja fuera</h3>
<p>Aquí la Tierra es una pelota perfecta. La real está un poco achatada, y las distancias sobre ella difieren de estas hasta en un 0,5% más o menos. Los vuelos reales se mantienen cerca del círculo máximo, no sobre él: siguen los vientos, y las normas de tráfico aéreo y de seguridad. Las costas están simplificadas, y se dejan fuera las islas de menos de 5000 km². El mapa de Mercator se va al infinito en los polos, así que aquí se corta en 85°. El mapa de Mercator no es un error: se hizo para navegar, cumple bien esa tarea, y una versión suya («Web Mercator») la siguen usando los mapas en línea, donde acercarse a una zona pequeña importa más que comparar continentes.</p>
<p>Datos del mapa: Natural Earth (dominio público).</p>
<div class="sources"><a class="source-link" href="https://en.wikipedia.org/wiki/Great-circle_distance" target="_blank" rel="noopener">Distancia de círculo máximo (Wikipedia, en inglés)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Rhumb_line" target="_blank" rel="noopener">Línea de rumbo (Wikipedia, en inglés)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Mercator_projection" target="_blank" rel="noopener">Proyección de Mercator (Wikipedia, en inglés)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Gnomonic_projection" target="_blank" rel="noopener">Proyección gnomónica (Wikipedia, en inglés)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Gall%E2%80%93Peters_projection" target="_blank" rel="noopener">Proyección de Gall–Peters (Wikipedia, en inglés)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Tissot%27s_indicatrix" target="_blank" rel="noopener">Indicatriz de Tissot (Wikipedia, en inglés)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Theorema_Egregium" target="_blank" rel="noopener">Theorema Egregium (Wikipedia, en inglés)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Greenland" target="_blank" rel="noopener">Groenlandia (Wikipedia, en inglés)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Africa" target="_blank" rel="noopener">África (Wikipedia, en inglés)</a><a class="source-link" href="https://pubs.usgs.gov/pp/1395/report.pdf" target="_blank" rel="noopener">J. P. Snyder, Map Projections: A Working Manual (USGS, 1987, en inglés)</a><a class="source-link" href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth (en inglés)</a><a class="source-link" href="https://mathshistory.st-andrews.ac.uk/Biographies/Mercator_Gerardus/" target="_blank" rel="noopener">Gerardus Mercator (MacTutor, en inglés)</a><a class="source-link" href="https://mathshistory.st-andrews.ac.uk/Biographies/Nunes/" target="_blank" rel="noopener">Pedro Nunes (MacTutor, en inglés)</a></div>`,
  },
});
