/* Todo mundo fica com a maior fatia · palavras para o visitante (pt). */
// O que cada pessoa recebe é a sua “parte”; um “pedaço” é um trecho inteiro do bolo, um “pedacinho” é um bocado de uma
// parte, e o que Ben tira do seu pedaço é “a apara”.
Wonderlattice.defineText('cake', 'pt', {
  invitationContext:
    'Neste exemplo, três pessoas têm gostos tão diferentes que cada uma pode receber uma fatia que, para ela, vale mais da metade do bolo.',
  invitations: {
    snack: [
      'Invente um lanche que valha uma negociação',
      'Desenhe um lanche comprido com três recheios. Invente três pessoas, cada uma fã de uma parte diferente. Marque dois cortes e dê um pedaço a cada uma.',
      'O pedaço que eu defenderia com toda a educação tem ____.',
    ],
    handoff: [
      'Sua missão é a diplomacia do bolo',
      'Escolha “Pedaços iguais”. Toque num pedaço para passá-lo adiante. Escolha uma nova distribuição e defenda essa escolha em uma frase.',
      'Se alguém reclamar, minha oferta de paz será ____.',
    ],
    tastes: [
      'Pegue emprestado o paladar de outra pessoa',
      'Mexa em “Quão diferentes são os gostos” e depois escolha “Achar um corte justo”. Crie um minicardápio para quem ficou com o pedaço mais curto.',
      'A menor sobremesa do meu cardápio tem gosto de ____.',
    ],
    drama: [
      'Um escândalo de bolo muito educado',
      'Escolha “Mais da metade para cada um”. Deslize uma faca até alguém ficar com inveja do pedaço ao lado. Narre o momento como num programa de culinária.',
      'Para salvar a festa, minha primeira atitude seria ____.',
    ],
    method: [
      'O que diria quem apita o jogo?',
      'Escolha “Me mostre um método”. Antes de apertar “Próximo passo”, invente uma fala para uma das três pessoas da turma.',
      'Pouco antes do próximo corte, alguém sussurra “____.”',
    ],
    treaty: [
      'Três garfos entram numa reunião de paz',
      'Antes de dividir um lanche de verdade ou imaginário, cada pessoa diz sua parte favorita. Jogando só, fale pelo seu eu da manhã, da tarde e da meia-noite.',
      'Eu trocaria numa boa o maior pedaço por ____.',
    ],
  },
  eyebrow: 'DIVISÃO JUSTA',
  name: 'Todo mundo fica com a maior fatia',
  tagline: 'Um bolo, três gostos. Corte do jeito certo e cada um acha que ficou com mais da metade.',
  title: 'Todo mundo fica com a maior fatia.',
  subtitle:
    'Três pessoas, três gostos, um bolo. Pedaços iguais deixam duas delas com inveja. O corte certo dá a cada uma mais da metade, pelo seu próprio gosto.',
  field: 'Teoria dos jogos · Divisão justa · Intuição enganada',
  sceneLabel: '3 pessoas · 1 bolo',
  sceneName: 'Corte justo',
  tip: 'Arraste uma faca · Toque num pedaço para passá-lo à pessoa seguinte · Teclas: ← → movem uma faca, ↑ ↓ trocam de faca, Enter troca os pedaços ao lado dela',
  actionLabel: 'Me mostre um método',
  nextLabel: 'Próximo passo',
  doneLabel: 'Voltar ao meu bolo',
  canvasLabel:
    'No alto, três pessoas, Ada, Ben e Cleo, cada uma com um anel que mostra quanto cada pedaço vale para ela. No meio, um bolo comprido de chocolate, morango e baunilha, e duas facas que você pode arrastar. Embaixo, uma faixa para cada pessoa, que brilha onde ela mais gosta do bolo.',
  panelEyebrow: 'Partes justas',
  whyLabel: 'Como todo mundo pode ganhar mais?',
  nudge:
    'Arraste as facas até ninguém fazer cara feia. Depois distribua os pedaços de outro jeito. Quem deveria ficar com o pedaço mais curto?',
  connection: {
    html: '<strong>Justo sem juiz.</strong> Aqui ninguém inveja o pedaço de ninguém. Em “Quem pede ganha”, ninguém preferiria trocar de par, e mesmo assim importa quem pede primeiro.',
    label: 'Visitar “Quem pede ganha”',
  },

  presets: [
    { name: 'Mais da metade para cada um', note: 'Pedaços desiguais, três pessoas felizes.', badge: '★' },
    { name: 'Pedaços iguais', note: 'Três comprimentos iguais, distribuídos em ordem.', badge: '=' },
    { name: 'Gostos iguais', note: 'Aí um terço para cada um é o melhor possível.', badge: '⅓' },
  ],

  people: ['Ada', 'Ben', 'Cleo'],
  flavours: ['chocolate', 'morango', 'baunilha'],
  fair: 'Achar um corte justo',
  taste: 'Quão diferentes são os gostos',
  tasteHint: 'Em 0%, os três gostam igualmente de cada parte do bolo.',

  // Drawn on the picture: keep them short.
  labels: {
    length: 'Tamanho',
    ofCake: (p) => `${p}% do bolo`,
    percent: (p) => `${p}%`,
    tastes: 'Gostos',
    trimming: 'Apara',
  },
  headline: {
    envies: (a, b) => `${a} inveja ${b}`,
    half: 'Cada um acha que tem mais da metade!',
    third: 'Cada um acha que tem mais de um terço!',
    fair: 'Ninguém inveja ninguém.',
  },

  readout: {
    title: 'Cada parte, pelo gosto de quem a recebe',
    share: (name, p) => `${name} ${p}%`,
    none: 'Ninguém inveja ninguém.',
    envies: (a, b) => `${a} inveja ${b}.`,
  },

  status: {
    smallest: (p) => `Menor parte: ${p}%`,
    step: (k, n) => `Passo ${k} de ${n}`,
  },

  // The method, step by step: Ada cuts, Ben trims, Cleo chooses first.
  tour: [
    'Primeiro, duas pessoas. Ada corta o bolo em dois pedaços que valem o mesmo para ela.',
    'Ben pega o pedaço que prefere. Ada fica com o outro, que para ela vale exatamente metade. Eu corto, você escolhe: ninguém inveja ninguém.',
    'Agora, três. Ada corta três pedaços iguais para ela, e Ben pega o seu favorito.',
    'Cleo pega o melhor dos dois que sobraram, e Ada fica com o último. Mas Cleo queria o de Ben: ela o inveja.',
    'Um conserto, achado por John Selfridge e depois por John Conway. De novo, Ada corta três pedaços iguais para ela.',
    'Ben apara o seu pedaço favorito até empatar com o segundo favorito. A apara espera de lado.',
    'Cleo escolhe primeiro. Depois Ben, que precisa pegar o pedaço aparado se Cleo o deixar. Ada fica com um não aparado.',
    'Até aqui, ninguém inveja ninguém. Ben, que não pegou o pedaço aparado, corta a apara em três pedacinhos iguais para ele.',
    'Cleo escolhe um pedacinho, depois Ada, depois Ben. Cinco cortes ao todo, e ninguém inveja ninguém.',
  ],

  guests: [
    {
      name: 'Hugo Steinhaus',
      note: 'Em 1944, escondido durante a guerra, perguntei como dividir um bolo de modo que cada uma de n pessoas receba pelo menos 1/n pelo seu próprio julgamento. Achei um jeito para três; Stefan Banach e Bronisław Knaster acharam um para qualquer número.',
    },
    {
      name: 'John Horton Conway',
      note: 'Por volta de 1960, John Selfridge achou um jeito de três pessoas dividirem um bolo sem inveja nenhuma, em cinco cortes. Mais tarde achei o mesmo jeito sozinho. Nenhum de nós dois o publicou.',
    },
  ],

  insight: {
    title: 'Como todo mundo pode ganhar mais?',
    html: `<p>Cada pessoa julga o bolo pelo seu próprio gosto. Na tela de abertura, o pedaço de Ada vale para Ada 56% do bolo inteiro, o de Cleo vale 56% para Cleo, e o de Ben, 56% para Ben. Juntos dão mais de 100%, porque cada um é medido numa moeda diferente: o morango que Cleo adora vale pouco para Ada, então dá-lo a Cleo não custa quase nada a Ada. Justo não precisa querer dizer igual. O pedaço de Cleo é o mais curto dos três.</p>
<div class="insight-visual">Ada: 56% pelo gosto de Ada · Cleo: 56% pelo gosto de Cleo · Ben: 56% pelo gosto de Ben</div>
<h3>Duas palavras para “justo”</h3>
<p><strong>Proporcional</strong>: com três pessoas, cada uma recebe pelo menos um terço, pelo seu próprio gosto. <strong>Sem inveja</strong>: ninguém preferiria a parte de outra pessoa. Quando o bolo inteiro é repartido, “sem inveja” é a condição mais forte: se a sua parte vale para você pelo menos tanto quanto cada uma das outras duas, ela vale pelo menos um terço. Basta os gostos de duas pessoas diferirem um pouco para existir uma divisão que dá a cada uma mais de 1/n (Dubins e Spanier, 1961; Woodall deu um jeito de cortá-la em 1986), embora as partes possam vir em vários pedacinhos. Com gostos iguais, um terço para cada um é o melhor possível.</p>
<h3>Eu corto, você escolhe</h3>
<p>Entre duas pessoas, uma corta o bolo em dois pedaços que para ela valem o mesmo, e a outra escolhe. Quem corta recebe exatamente a metade pelo seu gosto, e quem escolhe, pelo menos a metade, então nenhuma inveja a outra. Com três, não funciona: quem escolhe em segundo lugar pode querer o pedaço que já foi levado. Hugo Steinhaus perguntou em 1944 como dividir entre três ou mais; o método dele, e o de Banach e Knaster, dão a cada um pelo menos 1/n, mas não o livram da inveja.</p>
<h3>O truque da apara</h3>
<p>John Selfridge achou um jeito para três por volta de 1960, e John Conway o reencontrou sozinho mais tarde; nenhum dos dois o publicou. Ben apara o seu pedaço favorito para que ele empate com o seu segundo favorito: leve Cleo o que levar, sobra para Ben um dos seus favoritos. Ada avalia cada pedaço não aparado em um terço, e sempre sobra um para ela, então ela não inveja ninguém. Depois a apara é repartida. Ada nunca inveja quem ficou com o pedaço aparado: esse pedaço e a apara inteira, juntos, valem para ela só um terço. São no máximo cinco cortes, e duas das partes vêm em dois pedacinhos.</p>
<h3>O que esta sala simplifica</h3>
<p>O gosto de cada pessoa é o mesmo ao longo de todo um sabor, e se soma: um pedaço vale a soma das suas partes, e nenhuma migalha sozinha importa (ninguém quer só a cereja). Todos são sinceros sobre o seu gosto, e uma inveja menor que meio por cento não é contada. O corte justo tenta cada jeito de distribuir três pedaços inteiros, acha onde as facas dão aos três a mesma parte e fica com a maior parte sem inveja. Nem sempre é a melhor divisão que existe: partes em vários pedacinhos podem render mais. Para três ou mais pessoas, sempre existe uma divisão sem inveja em pedaços inteiros, mas nenhum método feito de um número finito de cortes e perguntas consegue achá-la sempre (Stromquist, 2008); a sala consegue procurar porque conhece de antemão o gosto de todos. Para qualquer número de pessoas, Haris Aziz e Simon Mackenzie acharam em 2016 o primeiro método sem inveja com um limite no número de passos, embora esse limite seja uma torre de seis n.</p>
<details><summary>A matemática, se você quiser</summary><p>O bolo é o intervalo [0, 1]. O gosto da pessoa i é uma densidade fᵢ ≥ 0 com ∫₀¹ fᵢ = 1, e um pedaço X vale Vᵢ(X) = ∫_X fᵢ. Aqui fᵢ é constante em cada sabor, e o controle deslizante a mistura com um gosto uniforme: (1 − m) + m·fᵢ. Para cada jeito de distribuir os pedaços da esquerda, do meio e da direita entre as pessoas a, b e c, o corte justo resolve V_a([0, x]) = V_b([x, y]) = V_c([y, 1]) = t, com t o maior possível, por bisseção. Fontes: H. Steinhaus, “The problem of fair division”, Econometrica 16 (1948) 101–104; W. Stromquist, “Envy-free cake divisions cannot be found by finite protocols”, Electron. J. Combin. 15 (2008) R11; H. Aziz and S. Mackenzie, “A discrete and bounded envy-free cake cutting protocol for any number of agents”, FOCS 2016.</p></details>
<div class="sources"><a class="source-link" href="https://en.wikipedia.org/wiki/Fair_cake-cutting" target="_blank" rel="noopener">Divisão justa de um bolo (em inglês)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Selfridge%E2%80%93Conway_procedure" target="_blank" rel="noopener">O procedimento de Selfridge–Conway (em inglês)</a><a class="source-link" href="https://en.wikipedia.org/wiki/Super-proportional_division" target="_blank" rel="noopener">Divisão superproporcional (em inglês)</a><a class="source-link" href="https://www.combinatorics.org/ojs/index.php/eljc/article/view/v15i1r11" target="_blank" rel="noopener">Stromquist 2008 (em inglês)</a><a class="source-link" href="https://arxiv.org/abs/1604.03655" target="_blank" rel="noopener">Aziz e Mackenzie 2016 (em inglês)</a><a class="source-link" href="https://www.quantamagazine.org/new-algorithm-solves-cake-cutting-problem-20161006/" target="_blank" rel="noopener">Quanta Magazine, 2016 (em inglês)</a></div>`,
  },
});
