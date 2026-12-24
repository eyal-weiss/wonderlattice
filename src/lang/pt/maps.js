/* O caminho reto que parece torto · palavras para o visitante (pt). */
Wonderlattice.defineText('maps', 'pt', {
  invitationContext:
    'Dois aviões voam na mesma velocidade. Num mapa plano, a rota mais curta ao redor da Terra pode parecer um desvio.',
  invitations: {
    postcard: [
      'Mesmos alfinetes. Duas viagens de férias.',
      'Escolha “De Madri a Pequim” e desenhe as duas rotas num só cartão-postal. Dê à rota brilhante e à tracejada paisagens, lanches e surpresas diferentes.',
      'Queria você aqui, mas antes você precisa saber sobre ____.',
    ],
    sticker: [
      'Mande um adesivo para o norte e veja-o inchar.',
      'Escolha Mercator. Toque perto do equador para colar um adesivo. Arraste-o para o norte. Desenhe uma cidade onde os objetos do dia a dia crescem assim a caminho da zona norte.',
      'Por uma tarde, eu deixaria gigante ____.',
    ],
    string: [
      'Um cadarço sai para explorar.',
      'Cole dois pedacinhos de fita numa bola. Estique um cadarço de um ao outro, rente à superfície. Acrescente uma terceira parada que faça o desvio valer a pena.',
      'Eu pegaria com gosto o caminho mais longo se ele passasse por ____.',
    ],
    ocean: [
      'Faça de um oceano todo o seu horizonte.',
      'Mude para o globo e arraste até ter quase só oceano à sua frente. Ponha os alfinetes em margens diferentes, pressione “Repetir a corrida” e invente uma ilha no caminho.',
      'Minha primeira manhã nessa ilha começa com ____.',
    ],
    arm: [
      'Desenhe uma curva gigante. Depois, troque de mapa.',
      'Escolha “De Nova York a Tóquio” e trace a rota brilhante no ar. Mude para o mapa gnomônico. Use os dois gestos para reger uma orquestra minúscula.',
      'A música muda quando minha mão ____.',
    ],
    split: [
      'Onde os dois caminhos se separam?',
      'Mova os alfinetes até as duas rotas quase se sobreporem. Mova um alfinete mais uma vez. Desenhe uma ilha imaginária no vão e dê a ela um porto.',
      'O porto da minha ilha fica de frente para ____.',
    ],
  },
  eyebrow: 'MAPAS',
  name: 'O caminho reto que parece torto',
  tagline:
    'Por que um avião de Nova York a Tóquio passa sobre o Alasca, e por que nenhum mapa plano conta toda a verdade.',
  title: 'O caminho reto que parece torto.',
  subtitle:
    'Dois aviões voam de Nova York a Tóquio na mesma velocidade. O da curva pousa primeiro. Arraste os alfinetes, ou troque o mapa.',
  field: 'Geometria numa bola · Mapas · Navegação',
  sceneLabel: 'Uma Terra, quatro retratos dela',
  tip: 'Arraste um alfinete para movê-lo, ou arraste o mapa para girar o mundo · Toque no mapa para colar um adesivo, arraste um para movê-lo · Teclas: 1 e 2 escolhem um alfinete, as setas o movem (ou giram o mundo), Esc solta, Enter repete a corrida',
  actionLabel: 'Repetir a corrida',
  canvasLabel:
    'Um mapa do mundo com dois alfinetes. Uma linha brilhante os liga pela rota mais curta sobre a Terra, e uma linha tracejada mantém um só rumo na bússola. Dois aviões correm por elas na mesma velocidade.',
  panelEyebrow: 'Escolha o mapa',
  whyLabel: 'Por que a curva é mais curta?',
  nudge: 'Mude para o mapa gnomônico. A rota curva vira uma linha reta, e é a linha da bússola que se entorta.',
  connection: {
    html: '<strong>Manter os ângulos, perder os tamanhos.</strong> O mapa de Mercator mantém redondo cada círculo pequeno, por mais que o aumente. As funções de “Entorte o plano” fazem o mesmo: entortam uma imagem e mantêm os ângulos minúsculos dela.',
    label: 'Entorte o plano',
  },

  presets: [
    { name: 'De Nova York a Tóquio', note: 'O caminho mais curto passa sobre o Alasca.' },
    { name: 'De Madri a Pequim', note: 'As duas perto de 40°N, mas a rota mais curta sobe até 59°N.' },
    { name: 'A Groenlândia faz dieta', note: 'Adesivos idênticos, e a Groenlândia levada para a África.' },
  ],
  yourOwn: 'Sua própria rota',
  cities: {
    newYork: 'Nova York',
    tokyo: 'Tóquio',
    madrid: 'Madri',
    beijing: 'Pequim',
    london: 'Londres',
    losAngeles: 'Los Angeles',
  },
  pin: (n) => `${n}`,

  // Numbers arrive already written in the page's language.
  km: (n) => `${n} km`,
  north: (x) => `${x}°N`,
  south: (x) => `${x}°S`,
  percent: (x) => `${x}%`,
  times: (x) => `${x}×`,

  truths: [
    'No mapa de Mercator, um só rumo na bússola é uma linha reta.',
    'No globo, a rota mais curta é um barbante bem esticado.',
    'No mapa gnomônico, toda rota mais curta é uma linha reta.',
    'Num mapa de áreas iguais, todo adesivo cobre a mesma área.',
  ],
  key: {
    arc: (km) => `Rota mais curta: ${km}`,
    rhumb: (km) => `Um só rumo na bússola: ${km}`,
  },
  flying: 'Dois aviões, a mesma velocidade…',
  first: (km) => `O da curva pousa primeiro: ${km} a menos`,
  saves: (km, percent) => `A rota mais curta poupa ${km} (${percent})`,
  same: 'Aqui as duas rotas são a mesma linha.',
  greenlandName: 'Groenlândia',
  greenlandLabel: (x) => `Groenlândia ${x}`,

  viewLabel: 'Mapa',
  views: ['Mercator', 'Globo', 'Gnomônico', 'Áreas iguais'],
  viewHints: [
    'O mapa de Mercator, de 1569: um rumo na bússola é uma linha reta.',
    'A Terra como uma bola: nada esticado, mas só metade dela à vista.',
    'Toda rota mais curta é uma linha reta, mas cabe menos da metade do mundo.',
    'O mapa de Gall–Peters: cada lugar mantém sua área verdadeira.',
  ],
  readout: {
    arc: 'Rota mais curta (círculo máximo)',
    rhumb: 'Um só rumo na bússola (linha de rumo)',
    greenland: 'A cópia da Groenlândia é desenhada',
  },
  rule: (percent) => `A rota mais curta é ${percent} mais curta.`,
  reaches: (lat) => `No caminho, ela chega a ${lat}.`,
  trueSize: (x) => `com ${x} o tamanho real`,
  atTrueSize: 'no tamanho real',
  stickerRules: [
    'Mercator desenha as áreas 1 ÷ cos²(latitude) vezes maiores: 4× a 60°, 33× a 80°.',
    'No globo nada é esticado: os adesivos só se inclinam perto da borda.',
    'Quanto mais longe do meio, maior o mapa gnomônico desenha as coisas.',
    'Áreas iguais, mas formas achatadas: perto dos polos, largas e baixas.',
  ],
  stickers: 'Adesivos idênticos pelo mundo todo',
  stickersHint: 'Cada um cobre a mesma área da Terra. Toque no mapa para colar um; arraste um para movê-lo.',
  status: (km) => `${km} pela rota mais curta`,
  dropped: (lat, x) => `Um adesivo em ${lat}, desenhado com ${x} o tamanho real.`,
  droppedGlobe: 'Um adesivo no globo, no tamanho real.',
  picked: (n) => `Alfinete ${n}: as setas o movem. Esc solta.`,
  letGo: 'As setas giram o mundo.',

  guests: [
    {
      name: 'Gerardus Mercator',
      note: 'Em 1569, ele desenhou um mapa-múndi em que o rumo firme da bússola de um marinheiro é uma linha reta.',
    },
    {
      name: 'Pedro Nunes',
      note: 'Ele mostrou que um navio que mantém um só rumo na bússola não segue um círculo máximo, e sim uma curva que espirala em direção ao polo.',
    },
    {
      name: 'Nicolas Auguste Tissot',
      note: 'Em 1859 e 1871, ele mostrou como ver o quanto um mapa estica, desenhando nele círculos minúsculos vindos do globo.',
    },
  ],

  insight: {
    title: 'Por que a curva é mais curta?',
    html: `<p>Numa bola, o caminho mais curto entre dois lugares segue um <strong>círculo máximo</strong>: onde a bola encontra um plano que passa pelo centro dela, como o equador. Estique bem um barbante entre Nova York e Tóquio num globo e ele segue para noroeste, sobre o Canadá e o Alasca, antes de descer até o Japão. São cerca de 10.850 km. Manter um só rumo na bússola o caminho todo, como faz a linha tracejada, leva cerca de 12.790 km.</p>
<div class="insight-visual">rota mais curta: um círculo máximo · reta no mapa de Mercator: um só rumo na bússola</div>
<h3>Por que a rota curta parece longa</h3>
<p>O mapa de Mercator estica tudo perto dos polos, então a parte norte da curva é desenhada muito mais comprida do que é. A linha tracejada mantém um só rumo na bússola, cruzando todos os meridianos no mesmo ângulo; ela se chama linha de rumo, ou loxodromia. Gerardus Mercator construiu seu mapa em 1569 para que as linhas de rumo saíssem retas, e isso fez dele uma carta excelente para os marinheiros: trace uma linha reta, leia o ângulo dela e siga a bússola. Mas uma linha reta no mapa dele quase nunca é o caminho mais curto.</p>
<h3>Um mapa em que as rotas mais curtas são retas</h3>
<p>O mapa gnomônico projeta o globo, a partir do centro dele, numa folha plana que o toca. Todo círculo máximo fica num plano que passa pelo centro, e esse plano encontra a folha numa linha reta, então toda rota mais curta é desenhada reta. O preço é um esticamento enorme, e cabe menos da metade do mundo. Os navegadores usavam os dois: traçavam a rota como uma linha reta numa carta gnomônica e depois copiavam os pontos dela para uma carta de Mercator, para se guiar por ela.</p>
<h3>Nenhum mapa plano conta toda a verdade</h3>
<p>Em 1827, Carl Friedrich Gauss provou que a curvatura de uma bola pertence à própria superfície (seu <em>Theorema Egregium</em>, o “teorema notável”), então nenhum pedaço de bola pode ser aberto num plano sem esticar. Todo mapa plano do mundo distorce alguma coisa. Um mapa pode manter todos os ângulos, como o de Mercator, ou todas as áreas, como o mapa de Gall–Peters daqui (e outros, como o de Mollweide e o mapa Equal Earth), mas nunca as duas coisas, e nenhum mantém todas as distâncias. Em 1859 e 1871, Nicolas Auguste Tissot mostrou como ver isso, desenhando no mapa pequenos círculos idênticos vindos do globo: num mapa que mantém os ângulos, eles continuam redondos mas mudam de tamanho; num que mantém as áreas, eles mantêm o tamanho mas ficam achatados. Os adesivos desta sala são os círculos dele.</p>
<details><summary>A Groenlândia e a África</summary><p>A Groenlândia cobre cerca de 2,17 milhões de km², e a África, cerca de 30,4 milhões de km², quatorze vezes mais. No mapa de Mercator, as duas parecem ter mais ou menos o mesmo tamanho, porque ele desenha as áreas 1 ÷ cos²(latitude) vezes maiores: quatro vezes a 60°, cerca de doze vezes a 73°, perto do meio da Groenlândia. Levada para o equador, a cópia dela encolhe até o tamanho real: mais ou menos o da República Democrática do Congo.</p></details>
<details><summary>A matemática, se você quiser</summary><p>Numa bola de raio R, a distância pelo círculo máximo entre as latitudes φ₁, φ₂ e as longitudes λ₁, λ₂ é R × Δσ, em que hav(Δσ) = hav(Δφ) + cos φ₁ cos φ₂ hav(Δλ) e hav(x) = sin²(x/2). Uma linha de rumo tem comprimento R × √(Δφ² + q²Δλ²), com q = Δφ ÷ Δψ, sendo Δψ a variação de ln tan(45° + φ/2), que é exatamente a altura de Mercator acima do equador: é por isso que as linhas de rumo saem retas no mapa dele. A sala usa R = 6.371 km. Os testes dela conferem as distâncias com um cálculo independente, e também que a rota mais curta cai sobre a linha reta do mapa na vista gnomônica.</p>
<p>Mercator não publicou como construiu seu mapa. Edward Wright publicou as primeiras tabelas precisas para desenhá-lo em 1599. Pedro Nunes já tinha descrito as linhas de rumo antes, no século XVI. Acredita-se que a projeção gnomônica seja a mais antiga de todas, talvez usada para mapas das estrelas na Grécia antiga.</p></details>
<h3>O que a sala deixa de fora</h3>
<p>A Terra daqui é uma bola perfeita. A de verdade é levemente achatada, e as distâncias sobre ela diferem destas em até cerca de 0,5%. Os voos de verdade ficam perto do círculo máximo, não em cima dele: seguem os ventos e as regras de tráfego aéreo e de segurança. Os litorais são simplificados, e ilhas com menos de 5.000 km² ficam de fora. O mapa de Mercator vai até o infinito nos polos, então aqui ele para em 85°. O mapa de Mercator não é um erro: foi feito para a navegação, faz bem esse trabalho, e uma versão dele (“Web Mercator”) ainda é usada pelos mapas online, em que dar zoom numa área pequena importa mais do que comparar continentes.</p>
<p>Dados do mapa: Natural Earth (domínio público).</p>
<div class="sources"><a class="source-link" href="https://en.wikipedia.org/wiki/Great-circle_distance" target="_blank" rel="noopener">Distância pelo círculo máximo (Wikipedia, em inglês)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Rhumb_line" target="_blank" rel="noopener">Linha de rumo (Wikipedia, em inglês)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Mercator_projection" target="_blank" rel="noopener">Projeção de Mercator (Wikipedia, em inglês)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Gnomonic_projection" target="_blank" rel="noopener">Projeção gnomônica (Wikipedia, em inglês)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Gall%E2%80%93Peters_projection" target="_blank" rel="noopener">Projeção de Gall–Peters (Wikipedia, em inglês)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Tissot%27s_indicatrix" target="_blank" rel="noopener">Indicatriz de Tissot (Wikipedia, em inglês)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Theorema_Egregium" target="_blank" rel="noopener">Theorema Egregium (Wikipedia, em inglês)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Greenland" target="_blank" rel="noopener">Groenlândia (Wikipedia, em inglês)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Africa" target="_blank" rel="noopener">África (Wikipedia, em inglês)</a><a class="source-link" href="https://pubs.usgs.gov/pp/1395/report.pdf" target="_blank" rel="noopener">J. P. Snyder, Map Projections: A Working Manual (USGS, 1987, em inglês)</a><a class="source-link" href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth (em inglês)</a><a class="source-link" href="https://mathshistory.st-andrews.ac.uk/Biographies/Mercator_Gerardus/" target="_blank" rel="noopener">Gerardus Mercator (MacTutor, em inglês)</a><a class="source-link" href="https://mathshistory.st-andrews.ac.uk/Biographies/Nunes/" target="_blank" rel="noopener">Pedro Nunes (MacTutor, em inglês)</a></div>`,
  },
});
