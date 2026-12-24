/* Todos se llevan el trozo más grande · palabras para el visitante (es). */
// Lo que recibe cada persona es su «parte»; un «trozo» es un tramo entero del pastel, un «pedazo» es un trocito de una
// parte, y lo que Ben quita de su trozo es «el recorte».
Wonderlattice.defineText('cake', 'es', {
  invitationContext:
    'En este ejemplo, tres personas tienen gustos tan distintos que cada una puede recibir un trozo que para ella vale más de la mitad del pastel.',
  invitations: {
    snack: [
      'Inventa una merienda digna de negociación',
      'Dibuja una merienda alargada con tres rellenos. Invéntate tres personas a las que les encante una parte distinta. Marca dos cortes y dale un trozo a cada una.',
      'El trozo por el que pelearía con mucha educación tiene ____.',
    ],
    handoff: [
      'Te toca la diplomacia pastelera',
      'Elige «Trozos iguales». Toca un trozo para pasárselo a la siguiente persona. Escoge un nuevo reparto y defiéndelo en una frase.',
      'Si alguien protesta, mi ofrenda de paz será ____.',
    ],
    tastes: [
      'Toma prestado otro paladar',
      'Mueve «Cuánto difieren sus gustos» y luego elige «Buscar un corte justo». Diseña un minimenú para quien se llevó el trozo más corto.',
      'El postre más diminuto de mi menú sabe a ____.',
    ],
    drama: [
      'Un escándalo pastelero muy educado',
      'Elige «Más de la mitad para cada uno». Desliza un cuchillo hasta que alguien envidie a quien tiene al lado. Narra el momento como si presentaras un programa de cocina.',
      'Para salvar la fiesta, sin perder ni un segundo yo ____.',
    ],
    method: [
      '¿Qué diría quien arbitra?',
      'Elige «Muéstrame un método». Antes de pulsar «Siguiente paso», invéntate una frase para una de las tres amistades.',
      'Justo antes del siguiente corte, alguien susurra «____».',
    ],
    treaty: [
      'Tres tenedores entran en una cumbre de paz',
      'Antes de compartir una merienda real o imaginaria, que cada cual diga su parte favorita. Si juegas por tu cuenta, habla por tu yo de la mañana, el de la tarde y el de medianoche.',
      'Con mucho gusto cambiaría el trozo más grande por ____.',
    ],
  },
  eyebrow: 'REPARTO JUSTO',
  name: 'Todos se llevan el trozo más grande',
  tagline: 'Un pastel, tres gustos. Córtalo bien y cada uno creerá que se llevó más de la mitad.',
  title: 'Todos se llevan el trozo más grande.',
  subtitle:
    'Tres personas, tres gustos, un pastel. Con trozos iguales, dos de ellas sienten envidia. El corte adecuado le da a cada una más de la mitad, según su propio gusto.',
  field: 'Teoría de juegos · Reparto justo · La intuición engañada',
  sceneLabel: '3 personas · 1 pastel',
  sceneName: 'Corte justo',
  tip: 'Arrastra un cuchillo · Toca un trozo para pasárselo a la siguiente persona · Teclas: ← → mueven un cuchillo, ↑ ↓ cambian de cuchillo, Enter intercambia los trozos que tiene a los lados',
  actionLabel: 'Muéstrame un método',
  nextLabel: 'Siguiente paso',
  doneLabel: 'Volver a mi pastel',
  canvasLabel:
    'Arriba, tres personas, Ada, Ben y Cleo, cada una con un anillo que muestra cuánto vale para ella cada trozo. En el centro, un pastel largo de chocolate, fresa y vainilla, y dos cuchillos que puedes arrastrar. Abajo, una franja por persona, que brilla donde más le gusta el pastel.',
  panelEyebrow: 'Partes justas',
  whyLabel: '¿Cómo pueden todos recibir más?',
  nudge:
    'Arrastra los cuchillos hasta que nadie ponga mala cara. Luego reparte los trozos de otra manera. ¿Quién debería llevarse el trozo más corto?',
  connection: {
    html: '<strong>Justo sin árbitro.</strong> Aquí nadie envidia el trozo de nadie. En «Gana quien pide», nadie preferiría cambiar de pareja, y aun así importa quién pide primero.',
    label: 'Visita «Gana quien pide»',
  },

  presets: [
    { name: 'Más de la mitad para cada uno', note: 'Trozos desiguales, tres personas contentas.', badge: '★' },
    { name: 'Trozos iguales', note: 'Tres longitudes iguales, repartidas en orden.', badge: '=' },
    { name: 'Los mismos gustos', note: 'Entonces un tercio para cada uno es lo mejor posible.', badge: '⅓' },
  ],

  people: ['Ada', 'Ben', 'Cleo'],
  flavours: ['chocolate', 'fresa', 'vainilla'],
  fair: 'Buscar un corte justo',
  taste: 'Cuánto difieren sus gustos',
  tasteHint: 'Al 0%, a los tres les gusta por igual cada parte del pastel.',

  // Drawn on the picture: keep them short.
  labels: {
    length: 'Largo',
    ofCake: (p) => `${p}% del pastel`,
    percent: (p) => `${p}%`,
    tastes: 'Gustos',
    trimming: 'Recorte',
  },
  headline: {
    envies: (a, b) => `${a} envidia a ${b}`,
    half: '¡Todos creen tener más de la mitad!',
    third: '¡Todos creen tener más de un tercio!',
    fair: 'Nadie envidia a nadie.',
  },

  readout: {
    title: 'Cada parte, según el gusto de su dueño',
    share: (name, p) => `${name} ${p}%`,
    none: 'Nadie envidia a nadie.',
    envies: (a, b) => `${a} envidia a ${b}.`,
  },

  status: {
    smallest: (p) => `Parte menor: ${p}%`,
    step: (k, n) => `Paso ${k} de ${n}`,
  },

  // The method, step by step: Ada cuts, Ben trims, Cleo chooses first.
  tour: [
    'Primero, dos personas. Ada corta el pastel en dos trozos que valen lo mismo para ella.',
    'Ben toma el trozo que más le gusta. Ada recibe el otro, que para ella vale justo la mitad. Yo corto, tú eliges: nadie envidia a nadie.',
    'Ahora, tres. Ada corta tres trozos iguales para ella, y Ben se queda con su favorito.',
    'Cleo toma el mejor de los dos que quedan, y Ada recibe el último. Pero Cleo quería el trozo de Ben: lo envidia.',
    'Un arreglo, de John Selfridge y más tarde de John Conway. De nuevo, Ada corta tres trozos iguales para ella.',
    'Ben recorta su trozo favorito hasta igualarlo al segundo. El recorte espera a un lado.',
    'Cleo elige primero. Luego Ben, que debe tomar el trozo recortado si Cleo lo deja. Ada recibe uno sin recortar.',
    'Hasta aquí, nadie envidia a nadie. Ben, que no se llevó el trozo recortado, corta el recorte en tres pedazos iguales para él.',
    'Cleo elige un pedazo, luego Ada, luego Ben. Cinco cortes en total, y nadie envidia a nadie.',
  ],

  guests: [
    {
      name: 'Hugo Steinhaus',
      note: 'En 1944, escondido durante la guerra, me pregunté cómo repartir un pastel de modo que cada una de n personas reciba al menos 1/n según su propio juicio. Encontré una manera para tres; Stefan Banach y Bronisław Knaster encontraron una para cualquier número.',
    },
    {
      name: 'John Horton Conway',
      note: 'Hacia 1960, John Selfridge encontró una manera de que tres personas se repartan un pastel sin ninguna envidia, con cinco cortes. Más tarde encontré la misma por mi cuenta. Ninguno de los dos la publicó.',
    },
  ],

  insight: {
    title: '¿Cómo pueden todos recibir más?',
    html: `<p>Cada persona juzga el pastel según su propio gusto. En la pantalla inicial, el trozo de Ada vale para Ada el 56% de todo el pastel, el de Cleo vale el 56% para Cleo, y el de Ben, el 56% para Ben. Juntos suman más del 100%, porque cada uno se mide en una moneda distinta: la fresa que a Cleo le encanta vale poco para Ada, así que dársela a Cleo casi no le cuesta nada a Ada. Justo no tiene por qué significar igual. El trozo de Cleo es el más corto de los tres.</p>
<div class="insight-visual">Ada: 56% según el gusto de Ada · Cleo: 56% según el gusto de Cleo · Ben: 56% según el gusto de Ben</div>
<h3>Dos palabras para «justo»</h3>
<p><strong>Proporcional</strong>: con tres personas, cada una recibe al menos un tercio, según su propio gusto. <strong>Sin envidia</strong>: nadie preferiría la parte de otro. Cuando se reparte todo el pastel, «sin envidia» es la condición más fuerte: si tu parte vale para ti al menos tanto como cada una de las otras dos, vale al menos un tercio. Basta con que los gustos de dos personas difieran un poco para que exista un reparto que le dé a cada una más de 1/n (Dubins y Spanier, 1961; Woodall dio una manera de cortarlo en 1986), aunque sus partes pueden venir en varios pedazos. Con los mismos gustos, un tercio para cada uno es lo mejor posible.</p>
<h3>Yo corto, tú eliges</h3>
<p>Entre dos, uno corta el pastel en dos trozos que para él valen lo mismo, y el otro elige. Quien corta recibe justo la mitad según su gusto, y quien elige, al menos la mitad, así que ninguno envidia al otro. Con tres, falla: quien elige en segundo lugar puede querer el trozo que ya se llevaron. Hugo Steinhaus preguntó en 1944 cómo repartir entre tres o más; su método, y el de Banach y Knaster, le dan a cada uno al menos 1/n, pero no lo libran de la envidia.</p>
<h3>El truco del recorte</h3>
<p>John Selfridge encontró una manera para tres hacia 1960, y John Conway la volvió a encontrar por su cuenta más tarde; ninguno la publicó. Ben recorta su trozo favorito para que empate con su segundo favorito: tome lo que tome Cleo, a Ben le queda uno de sus favoritos. Ada valora cada trozo sin recortar en un tercio, y siempre le queda uno, así que no envidia a nadie. Después se reparte el recorte. Ada nunca envidia a quien se llevó el trozo recortado: ese trozo y todo el recorte juntos valen para ella solo un tercio. Hacen falta cinco cortes como máximo, y dos de las partes vienen en dos pedazos.</p>
<h3>Lo que esta sala simplifica</h3>
<p>El gusto de cada persona es el mismo a lo largo de todo un sabor, y se suma: un trozo vale la suma de sus partes, y ninguna miga suelta importa (nadie quiere solo la cereza). Todos son sinceros sobre su gusto, y una envidia menor que medio por ciento no cuenta. El corte justo prueba cada manera de repartir tres trozos enteros, busca dónde los cuchillos les dan la misma parte a los tres, y se queda con la parte más grande sin envidia. No siempre es el mejor reparto que existe: las partes en varios pedazos pueden lograr más. Para tres o más personas, siempre existe un reparto sin envidia en trozos enteros, pero ningún método hecho de una cantidad finita de cortes y preguntas puede encontrarlo siempre (Stromquist, 2008); la sala puede buscarlo porque conoce de antemano el gusto de todos. Para cualquier número de personas, Haris Aziz y Simon Mackenzie encontraron en 2016 el primer método sin envidia con un límite en su número de pasos, aunque ese límite es una torre de seis n.</p>
<details><summary>Las matemáticas, si te apetecen</summary><p>El pastel es el intervalo [0, 1]. El gusto de la persona i es una densidad fᵢ ≥ 0 con ∫₀¹ fᵢ = 1, y un trozo X vale Vᵢ(X) = ∫_X fᵢ. Aquí fᵢ es constante en cada sabor, y el deslizador la mezcla con un gusto uniforme: (1 − m) + m·fᵢ. Para cada manera de repartir los trozos izquierdo, central y derecho entre las personas a, b y c, el corte justo resuelve V_a([0, x]) = V_b([x, y]) = V_c([y, 1]) = t, con t lo más grande posible, por bisección. Fuentes: H. Steinhaus, “The problem of fair division”, Econometrica 16 (1948) 101–104; W. Stromquist, “Envy-free cake divisions cannot be found by finite protocols”, Electron. J. Combin. 15 (2008) R11; H. Aziz and S. Mackenzie, “A discrete and bounded envy-free cake cutting protocol for any number of agents”, FOCS 2016.</p></details>
<div class="sources"><a class="source-link" href="https://en.wikipedia.org/wiki/Fair_cake-cutting" target="_blank" rel="noopener">Reparto justo de un pastel (Wikipedia, en inglés)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Selfridge%E2%80%93Conway_procedure" target="_blank" rel="noopener">El procedimiento de Selfridge–Conway (Wikipedia, en inglés)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Super-proportional_division" target="_blank" rel="noopener">Reparto superproporcional (Wikipedia, en inglés)</a><a class="source-link" href="https://www.combinatorics.org/ojs/index.php/eljc/article/view/v15i1r11" target="_blank" rel="noopener">Stromquist 2008 (en inglés)</a><a class="source-link" href="https://arxiv.org/abs/1604.03655" target="_blank" rel="noopener">Aziz y Mackenzie 2016 (en inglés)</a><a class="source-link" href="https://www.quantamagazine.org/new-algorithm-solves-cake-cutting-problem-20161006/" target="_blank" rel="noopener">Quanta Magazine, 2016 (en inglés)</a></div>`,
  },
});
