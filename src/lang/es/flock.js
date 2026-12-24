Wonderlattice.defineText('flock', 'es', {
  invitationContext:
    'Cada ave se orienta observando a las aves cercanas. Toda una bandada puede girar a la vez sin un líder.',
  invitations: {
    orchestra: [
      '¿Cómo sonaría una bandada si cada ave tocara una nota?',
      'Muestra un vecindario y sigue al ave dentro del círculo. Tararea una nota para ella. ¿Qué hace que cambie tu nota?',
      'Mi nota cambia cuando ____.',
    ],
    memory: [
      '¿Cuánto dura un giro?',
      'Con las estelas de luz activadas, observa cómo se curva una. Traza la curva en el aire y sigue girando cuando el ave vuelva a volar en línea recta.',
      'Termino el giro cuando ____.',
    ],
    harbor: [
      '¿Puedes guiar la bandada a un puerto imaginario?',
      'Elige una zona del cielo. Reúne allí a las aves con solo tres toques. Diseña un puerto más difícil para otra persona.',
      'El puerto tiene forma de ____.',
    ],
    fourth: [
      'Dales a las aves una regla nueva.',
      'Elige «Repeler» y arrastra el dedo entre las aves. Imagina una regla para que dos aves que se separaron vuelvan a encontrarse. ¿Qué señal podría enviar una a la otra?',
      'Cuando te pierdo de vista, ____.',
    ],
    chorus: [
      '¿Puede un grupo cambiar de rumbo sin director?',
      'Siéntense en círculo. Cada persona gira despacio un dedo para apuntar como alguien de al lado. Inventen una señal secreta que mande una ola alrededor del círculo.',
      'Nuestra señal secreta es ____.',
    ],
    weather: [
      '¿Cómo encerrarías una tormenta en una bandada?',
      'Agita el cielo con los tres controles deslizantes. Elige «Guardar este momento» y mueve un solo control para que vuelva la calma. ¿Qué cielo colgarías en tu pared?',
      'El cielo cambia cuando ____.',
    ],
  },
  tryHere: 'Probar con la bandada ↑',
  birdCount: '{n} aves',
  invitationPrompts: {
    orchestra: [
      'Quiero inventar un sonido para el ave que está dentro del círculo mientras se mueve con la bandada.',
      'Si dejé el espacio en blanco, pregúntame qué podría hacer el ave para cambiar el sonido y espera. Si ya contesté, ayúdame a probar mi regla con la voz o dando golpecitos. Sugiere un cambio para probar y deja que decida qué versión me gusta.',
    ],
  },
  eyebrow: 'EMERGENCIA',
  name: 'Una mente de muchos',
  tagline: 'Sin líder, solo vecinos: guía una bandada y ponla en movimiento.',
  title: 'Una mente de muchos.',
  subtitle:
    'Cada pájaro solo mira a sus vecinos más cercanos, y nadie manda. Cambia cuánto se siguen unos a otros y mira cómo se forma una bandada.',
  field: 'Sistemas dinámicos · Emergencia',
  sceneLabel: 'Un mundo de decisiones locales',
  sceneName: 'El colectivo en movimiento',
  tip: 'Toca o arrastra para guiar la bandada · Las flechas mueven tu toque y Escape lo suelta · Los bordes se conectan',
  actionLabel: 'Dispersar la bandada',
  canvasLabel:
    'Una bandada de marcas en movimiento. Toca, arrastra o usa las flechas para guiarla. Presiona Escape para soltarla.',
  panelEyebrow: 'Reglas locales',
  whyLabel: '¿Quién manda aquí?',
  nudge: 'Baja «Seguir la dirección» a cero. ¿Puede un grupo mantenerse unido sin ponerse de acuerdo sobre adónde ir?',
  connection: {
    html: '<strong>Un patrón sin planificador.</strong> Aquí, una bandada entera surge de pequeñas interacciones. En Escucha la forma, una onda nueva surge al sumar dos más sencillas.',
    label: 'Mira cómo se combinan las ondas',
  },
  presets: [
    {
      name: 'En compañía',
      note: 'Encontrar una dirección común.',
    },
    {
      name: 'Cada uno a lo suyo',
      note: 'Que manden los caminos individuales.',
    },
    {
      name: 'Muy juntos',
      note: 'Unión sin mucho acuerdo.',
    },
  ],
  align: 'Seguir la dirección',
  cohesion: 'Mantenerse juntos',
  separate: 'Guardar distancia',
  influence: 'Tu toque',
  attract: 'Atraer',
  repel: 'Repeler',
  trails: 'Dejar estelas de luz',
  neighbors: 'Mostrar un vecindario',
  agreement: 'Acuerdo de dirección',
  status: (n) => `${n} decisiones individuales`,
  guests: [
    {
      name: 'John Conway',
      credit: 'Thane Plambeck (recortada)',
      note: 'Su Juego de la vida también crea sorpresas a partir de reglas locales diminutas.',
    },
    {
      name: 'Alan Turing',
      note: 'Su modelo de patrones mostró cómo los cambios locales pueden crear manchas y rayas.',
    },
  ],
  insight: {
    title: '¿Quién manda aquí?',
    html: `<p>Nadie. Cada marca en movimiento solo mira a sus vecinos cercanos y sigue tres tendencias: no amontonarse, seguir su dirección y mantenerse cerca.</p>
<div class="insight-visual">Interacciones individuales → movimiento colectivo</div>
<h3>El patrón vive entre los individuos</h3>
<p>Ninguna marca conoce la forma completa de la bandada. Puede surgir un movimiento coherente porque cada una responde a una pequeña parte del grupo. Tu cursor añade una atracción o una repulsión desde fuera.</p>
<h3>Un modelo, no un animal completo</h3>
<p>Esta es una versión simplificada del modelo Boids de Craig Reynolds. Capta algunos rasgos visuales de las bandadas y los bancos de peces, pero no explica cada decisión que toman las aves o los peces reales.</p>
<h3>Mira con los ojos de uno</h3>
<p>Activa «Mostrar un vecindario». El círculo marca hasta dónde percibe un individuo; las líneas apuntan a los vecinos que lo influyen. Los bordes opuestos están conectados, así que un vecino puede estar cerca al otro lado de un borde.</p>
<details><summary>¿Qué mide el «acuerdo»?</summary><p>Promediamos todos los vectores de dirección unitarios y tomamos la longitud del resultado. Cerca del 100% significa que todos apuntan más o menos hacia el mismo lado. Cerca de cero significa que las direcciones casi se anulan. Es una descripción de la bandada en este momento, no una puntuación.</p><p>Cada paso combina las tendencias de separación, alineación y cohesión, y luego limita la velocidad. Todos los individuos se actualizan a partir del mismo estado anterior.</p></details>
<div class="sources"><a class="source-link" href="https://www.red3d.com/cwr/boids/index.html" target="_blank" rel="noopener">Craig Reynolds sobre Boids (en inglés)</a></div>`,
  },
});
