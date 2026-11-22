/**
 * Educational and bioacoustic divulgation metadata:
 * - Species ornithological & acoustic cards
 * - Visual guide to reading spectrograms
 * - Guided 1-click A/B anatomy experiments
 */

export const SPECIES_EDUCATION = {
  turpial: {
    commonName: 'Turpial venezolano',
    scientificName: 'Icterus icterus',
    region: 'Venezuela y Colombia',
    habitatLabel: 'Sabanas, bosques secos y matorrales',
    freqRange: '1.5 – 3.0 kHz',
    songRole: 'Territorio y cohesión de pareja (dúos)',
    conservation: 'Preocupación menor (LC)',
    bioacoustics:
      'Su siringe y orofaringe acoplada producen silbidos aflautados muy puros y potentes con intervalos musicales limpios y escaso ruido respiratorio.',
    funFact:
      'Es el Ave Nacional de Venezuela desde el 23 de mayo de 1958; su canto suele escucharse al amanecer desde lo alto de árboles y cardones.'
  },
  cardenalito: {
    commonName: 'Cardenalito',
    scientificName: 'Spinus cucullatus',
    region: 'Venezuela (norte y cordillera)',
    habitatLabel: 'Piedemontes, cafetales y bordes de bosque',
    freqRange: '2.8 – 6.2 kHz',
    songRole: 'Cortejo y contacto en bandadas',
    conservation: 'En peligro (EN)',
    conservationAlert: true,
    bioacoustics:
      'Su tracto vocal corto y alta presión sub-siríngea generan secuencias veloces de notas agudas cristalinas con trinos brillantes en frecuencias altas.',
    funFact:
      'En el siglo XX fue cruzado con canarios domésticos para dar origen al famoso «canario de factor rojo»; hoy es símbolo prioritario de conservación en Venezuela.'
  },
  cristofue: {
    commonName: 'Cristofué / Bienteveo',
    scientificName: 'Pitangus sulphuratus',
    region: 'Venezuela y toda América',
    habitatLabel: 'Zonas abiertas, ríos y áreas urbanas',
    freqRange: '1.6 – 3.8 kHz',
    songRole: 'Defensa territorial y alerta',
    conservation: 'Preocupación menor (LC)',
    bioacoustics:
      'A diferencia de aves de silbido puro, sus membranas siríngeas generan armónicos marcados que le dan un timbre nasal penetrante en el llamado «¡Cris-to-fué!».',
    bioClue:
      'Sus membranas siríngeas generan armónicos marcados que le dan un timbre nasal penetrante en un llamado rítmico de tres sílabas.',
    funFact:
      'Su nombre popular en Venezuela proviene directamente de la onomatopeya de su canto de tres sílabas; en otros países se le conoce como Bienteveo o Bichofué.'
  },
  paraulata: {
    commonName: 'Paraulata llanera',
    scientificName: 'Mimus gilvus',
    region: 'Venezuela, Caribe y Sudamérica',
    habitatLabel: 'Llanos, sabanas y jardines',
    freqRange: '1.4 – 5.5 kHz',
    songRole: 'Territorio, cortejo e imitación vocal',
    conservation: 'Preocupación menor (LC)',
    bioacoustics:
      'Su siringe dual altamente flexible cambia con rapidez entre silbidos, trinos y notas ásperas, repitiendo cada motivo 2 o 3 veces antes de improvisar otro.',
    funFact:
      'Es una experta imitadora: puede incorporar fragmentos del canto del Cristofué, zorzales e incluso sonidos urbanos dentro de su propio repertorio.'
  },
  thrush: {
    commonName: 'Zorzal patagónico',
    scientificName: 'Turdus falcklandii',
    region: 'Patagonia (Chile y Argentina)',
    habitatLabel: 'Bosques templados, valles y huertos',
    freqRange: '1.4 – 3.4 kHz',
    songRole: 'Canto matutino de territorio',
    conservation: 'Preocupación menor (LC)',
    bioacoustics:
      'Su tráquea moderadamente larga aporta un cuerpo medio cálido, combinando frases rítmicas de 2 a 3 notas con silbidos suaves.',
    funFact:
      'Es uno de los cantores más madrugadores del sur sudamericano y suele repetir motivos cortos en serie antes de cambiar de percha.'
  },
  nightingale: {
    commonName: 'Ruiseñor común',
    scientificName: 'Luscinia megarhynchos',
    region: 'Europa, Asia y norte de África',
    habitatLabel: 'Bosques ribereños y matorrales densos',
    freqRange: '1.6 – 6.0 kHz',
    songRole: 'Atracción de pareja (canto nocturno)',
    conservation: 'Preocupación menor (LC)',
    bioacoustics:
      'Domina el control independiente de ambas mitades de la siringe, alternando silbidos puros en crescendo con cascadas rápidas de dos voces simultáneas.',
    funFact:
      'Un solo macho adulto puede almacenar más de 200 tipos de estrofas distintas y cantar de noche cuando el ruido ambiental es menor.'
  },
  blackbird: {
    commonName: 'Mirlo común',
    scientificName: 'Turdus merula',
    region: 'Europa, Asia y zonas introducidas',
    habitatLabel: 'Bosques, parques y jardines',
    freqRange: '1.3 – 3.2 kHz',
    songRole: 'Territorio al amanecer y atardecer',
    conservation: 'Preocupación menor (LC)',
    bioacoustics:
      'Mantiene la cavidad orofaríngea sintonizada con la frecuencia fundamental (seguimiento de filtro), suprimiendo armónicos para lograr su característico timbre aflautado.',
    funFact:
      'Los mirlos urbanos cantan ligeramente más agudo y con frases más cortas que los de bosque para sobresalir por encima del ruido del tráfico.'
  },
  canary: {
    commonName: 'Canario doméstico',
    scientificName: 'Serinus canaria',
    region: 'Islas Macaronésicas (origen) / Mundial',
    habitatLabel: 'Arboledas y cría doméstica',
    freqRange: '2.5 – 6.8 kHz',
    songRole: 'Cortejo y competencia vocal',
    conservation: 'Preocupación menor (LC)',
    bioacoustics:
      'Su tráquea corta y pico abierto irradian trinos rápidos en frecuencia modulada («giros») con alta velocidad de articulación de los sacos aéreos.',
    funFact:
      'En bioacústica es un modelo clásico para estudiar cómo las aves renuevan neuronas en los núcleos cerebrales del canto cada temporada.'
  },
  wren: {
    commonName: 'Chochín / Ratona',
    scientificName: 'Troglodytes aedon / troglodytes',
    region: 'América y Eurasia',
    habitatLabel: 'Sotobosque, cercos y matorrales',
    freqRange: '2.8 – 7.5 kHz',
    songRole: 'Defensa activa de territorio',
    conservation: 'Preocupación menor (LC)',
    bioacoustics:
      'A pesar de su tamaño diminuto, una alta presión de sacos aéreos y un tubo traqueal muy corto producen cascadas velocísimas de gran potencia acústica.',
    funFact:
      'Su canto puede superar en intensidad por unidad de peso corporal al de muchas aves diez veces más grandes.'
  },
  duck: {
    commonName: 'Ánade real (Pato)',
    scientificName: 'Anas platyrhynchos',
    region: 'Hemisferio norte y cosmopolita',
    habitatLabel: 'Lagunas, humedales y ríos calmos',
    freqRange: '0.3 – 2.8 kHz',
    songRole: 'Contacto grupal y cohesión (hembra)',
    conservation: 'Preocupación menor (LC)',
    bioacoustics:
      'A diferencia de las aves cantoras, genera pulsos ricos en armónicos filtrados por formantes nasales en la tráquea y el pico ancho y plano, creando el timbre de «cuac».',
    bioClue:
      'Genera pulsos ricos en armónicos filtrados por formantes nasales en la tráquea y un pico ancho y plano.',
    funFact:
      'Solo las hembras emiten el clásico «cuac» resonante en serie descendente; los machos producen un llamado mucho más suave y rasposo.'
  },
  goose: {
    commonName: 'Ganso común',
    scientificName: 'Anser anser',
    region: 'Eurasia (silvestre) / Cosmopolita',
    habitatLabel: 'Humedales, praderas y lagos',
    freqRange: '0.18 – 2.2 kHz',
    songRole: 'Vuelo en formación y vigilancia',
    conservation: 'Preocupación menor (LC)',
    bioacoustics:
      'Su tráquea larga actúa como un tubo resonador grave que enfatiza armónicos bajos y un formante nasal profundo en el trompeteo bi-silábico «ka-honk».',
    bioClue:
      'Su tráquea larga actúa como un tubo resonador grave que enfatiza armónicos bajos y un formante nasal profundo.',
    funFact:
      'Durante la migración en «V», las llamadas nasales graves permiten mantener la coordinación de la bandada incluso entre niebla o de noche.'
  },
  guacamaya: {
    commonName: 'Guacamaya azul-amarilla',
    scientificName: 'Ara ararauna',
    region: 'Venezuela (Caracas, Orinoco, Amazonas) y Sudamérica',
    habitatLabel: 'Selvas húmedas, morichales y ciudades arborizadas',
    freqRange: '0.6 – 3.5 kHz',
    songRole: 'Cohesión de bandada en vuelo y contacto de pareja',
    conservation: 'Preocupación menor (LC)',
    bioacoustics:
      'Su siringe traqueobronquial produce pulsos densos ricos en armónicos que atraviesan filtros resonantes abiertos y un pico ganchudo ancho para proyectar llamados potentes a gran distancia.',
    bioClue:
      'Emite llamados potentes y ásperos ricos en armónicos, diseñados para mantener contacto entre bandadas en vuelo a larga distancia.',
    funFact:
      'En Caracas sobrevuelan libremente bandadas de decenas de guacamayas cada mañana y tarde; además, su lengua gruesa y carnosa les permite modular vocalizaciones complejas.'
  },
  buho: {
    commonName: 'Búho cornudo',
    scientificName: 'Bubo virginianus',
    region: 'América (bosques y sabanas)',
    habitatLabel: 'Bosques nocturnos, quebradas y sabanas arboladas',
    freqRange: '0.25 – 0.6 kHz',
    songRole: 'Territorio nocturno a larga distancia',
    conservation: 'Preocupación menor (LC)',
    bioacoustics:
      'Una tráquea ancha y larga junto a una siringe sin tensión excesiva producen ululatos graves casi senoidales; las ondas bajas se difractan alrededor de los troncos sin dispersarse.',
    funFact:
      'Sus «cuernos» no son orejas sino penachos de plumas; sus oídos reales son asimétricos para triangular presas en oscuridad total.'
  },
  colibri: {
    commonName: 'Colibrí esmeralda',
    scientificName: 'Saucerottia tobaci',
    region: 'Venezuela, Caribe y Sudamérica',
    habitatLabel: 'Jardines, bosques nublados y matorrales floridos',
    freqRange: '5.5 – 8.2 kHz',
    songRole: 'Defensa de parches de néctar y cortejo',
    conservation: 'Preocupación menor (LC)',
    bioacoustics:
      'Su siringe diminuta y tráquea extremadamente corta resuenan por encima de 6 kHz en ráfagas rapidísimas, evitando por completo el enmascaramiento de insectos y viento en graves.',
    funFact:
      'Es una de las pocas familias de aves, junto con los pájaros cantores y loros, capaces de aprender vocalizaciones nuevas por imitación.'
  },
  azulejo: {
    commonName: 'Azulejo de jardín',
    scientificName: 'Thraupis episcopus',
    region: 'Venezuela, Centro y Sudamérica',
    habitatLabel: 'Jardines urbanos, parques y bosques secundarios',
    freqRange: '4.4 – 7.4 kHz',
    songRole: 'Cohesión de pareja y presencia territorial en copas',
    conservation: 'Preocupación menor (LC)',
    bioacoustics:
      'Emite secuencias rápidas de notas sibilantes y finas muy agudas en el borde superior del espectro urbano, manteniéndose audible sobre el tráfico grave.',
    funFact:
      'Es una de las aves más familiares de los patios y plazas de Venezuela; sus plumas azules deben gran parte de su color a la nanoestructura que dispersa la luz, no solo a pigmentos.'
  },
  campanero: {
    commonName: 'Pájaro campanero',
    scientificName: 'Procnias averano',
    region: 'Venezuela (cordilleras y Guayana) y Trinidad',
    habitatLabel: 'Bosques nublados y selvas húmedas de montaña',
    freqRange: '1.2 – 3.5 kHz',
    songRole: 'Exhibición de machos adultos en perchas altas',
    conservation: 'Preocupación menor (LC)',
    bioacoustics:
      'Su siringe y enorme abertura bucal producen un golpe percusivo seguido de una campanada metálica con parciales inarmónicos que resuena a más de un kilómetro.',
    bioClue:
      'Su enorme abertura bucal y siringe generan un ataque explosivo seguido de una resonancia metálica rica en parciales inarmónicos capaz de viajar más de un kilómetro por el dosel.',
    funFact:
      'Los machos exhiben un penacho de carúnculas negras colgantes bajo el pico y rivalizan entre las aves más ruidosas del planeta, superando los 110 decibelios.'
  },
  guacharo: {
    commonName: 'Guácharo',
    scientificName: 'Steatornis caripensis',
    region: 'Venezuela (Caripe) y norte de Sudamérica',
    habitatLabel: 'Cuevas oscuras y bosques montanos con palmas',
    freqRange: '0.6 – 12+ kHz (clicks)',
    songRole: 'Ecolocalización cavernícola y llamadas sociales',
    conservation: 'Preocupación menor (LC)',
    bioacoustics:
      'A diferencia de los murciélagos ultrasónicos, el guácharo navega cavernas oscuras mediante chasquidos o clicks de banda ancha audibles para el oído humano, acompañados de graznidos roncos.',
    bioClue:
      'Emite trenes acelerados de pulsos brevísimos y chasquidos de banda ancha perfectamente audibles en el espectrograma como líneas verticales, junto con llamadas cavernícolas ásperas.',
    funFact:
      'Alexander von Humboldt lo describió científicamente en 1799 tras visitar la célebre Cueva del Guácharo en Caripe (estado Monagas); es la única ave frugívora nocturna voladora conocida.'
  },
  cuco: {
    commonName: 'Cuco europeo',
    scientificName: 'Cuculus canorus',
    region: 'Europa, Asia y África (migratorio)',
    habitatLabel: 'Bosques templados, campiñas y humedales con cañaverales',
    freqRange: '520 – 780 Hz',
    songRole: 'Anuncio territorial primaveral del macho',
    conservation: 'Preocupación menor (LC)',
    bioacoustics:
      'Produce un intervalo bisílabo puro y aflautado de tercera mayor o menor descendente («¡Cu-cú!»), con escasos armónicos y resonancia traqueal hueca que viaja gran distancia.',
    bioClue:
      'Vocaliza un par de notas aflautadas muy puras separadas por una pausa breve y un intervalo musical descendente limpio (tercera mayor o menor) con casi nada de ruido.',
    funFact:
      'Famoso por su parasitismo de puesta y por haber inspirado el mecanismo acústico de los relojes de cuco tradicionales de la Selva Negra.'
  },
  cuervo: {
    commonName: 'Cuervo común',
    scientificName: 'Corvus corax',
    region: 'Hemisferio Norte (Norteamérica, Europa y Asia)',
    habitatLabel: 'Acantilados, bosques boreales, tundras y montañas',
    freqRange: '130 – 950 Hz',
    songRole: 'Comunicación social compleja, alerta y cohesión',
    conservation: 'Preocupación menor (LC)',
    bioacoustics:
      'Su gran tamaño corporal y tráquea robusta producen un graznido gutural grave («¡Kraaa!») saturado de armónicos bajos y pulsaciones glóticas ásperas (~34 Hz).',
    bioClue:
      'Su tracto vocal largo produce llamadas muy graves y guturales con armónicos bajos densos y gran aspereza glótica, lejos de los silbidos agudos de pequeños pájaros.',
    funFact:
      'Está entre las aves más inteligentes del planeta: resuelve acertijos complejos, fabrica herramientas y posee docenas de llamadas diferenciadas e incluso imitación vocal.'
  },
  gaviota: {
    commonName: 'Gaviota argéntea',
    scientificName: 'Larus argentatus',
    region: 'Costas del Atlántico Norte y mares templados',
    habitatLabel: 'Acantilados costeros, estuarios, playas y lagunas',
    freqRange: '900 Hz – 3.2 kHz',
    songRole: 'Reclamo territorial en colonia y «Llamada Larga»',
    conservation: 'Preocupación menor (LC)',
    bioacoustics:
      'Combina quejidos descendentes nasales («¡Kiii-ooo!») con la célebre «Llamada Larga» en cascada rítmica («¡Kyo-kyo-kyaa!»), cargada de formantes brillantes para atravesar el estruendo del oleaje.',
    bioClue:
      'Alterna gemidos descendentes penetrantes con series arqueadas rítmicas de notas nasales brillantes optimizadas para propagarse sobre el viento marino y el oleaje.',
    funFact:
      'Las gaviotas adultas muestran una mancha roja bajo la punta del pico amarillo que sirve de diana visual para que los polluelos picoteen y soliciten alimento.'
  }
};

export const SPECTROGRAM_GUIDE = [
  {
    id: 'whistle',
    swatchClass: 'swatch-whistle',
    title: 'Línea fina y continua',
    desc: 'Silbido tonal puro (Turpial, Mirlo): casi toda la energía está en una sola frecuencia.'
  },
  {
    id: 'trill',
    swatchClass: 'swatch-trill',
    title: 'Barras verticales rápidas',
    desc: 'Trino veloz (Cardenalito, Canario, Chochín): sílabas muy breves repetidas en milisegundos.'
  },
  {
    id: 'nasal',
    swatchClass: 'swatch-nasal',
    title: 'Bandas paralelas apiladas',
    desc: 'Voz nasal con armónicos (Pato, Ganso): múltiplo de la frecuencia fundamental resonando en la tráquea.'
  },
  {
    id: 'dual',
    swatchClass: 'swatch-dual',
    title: 'Doble trazo o zigzag',
    desc: 'Siringe dual y vibrato (Ruiseñor, Cristofué, Paraulata): dos membranas o modulación de frecuencia.'
  }
];

export const ANATOMY_EXPERIMENTS = [
  {
    id: 'dual-syrinx',
    title: 'Siringe: 1 vs. 2 voces',
    parts: ['syrinx'],
    motif: 'duet',
    phaseA: {
      label: 'A · 1 membrana',
      params: { syrinx: { dualVoice: 0, harmonicRichness: 0.14 } },
      explanation:
        'Paso A (1 membrana): la segunda mitad de la siringe está silenciada (0%). Observa en el espectrograma una sola línea limpia. Pulsa de nuevo para activar la 2ª membrana.'
    },
    phaseB: {
      label: 'B · 2 membranas',
      params: { syrinx: { dualVoice: 0.95, harmonicRichness: 0.34 } },
      explanation:
        'Paso B (2 membranas activas): ambas mitades de la siringe vibran a la vez en frecuencias distintas, dibujando dos trazos paralelos simultáneos en el espectrograma.'
    }
  },
  {
    id: 'beak-filter',
    title: 'Pico: cerrado vs. abierto',
    parts: ['beak'],
    phaseA: {
      label: 'A · Pico cerrado',
      params: { beak: { aperture: 0.14, beakMod: 0.1 } },
      explanation:
        'Paso A (Pico casi cerrado, 14%): el pico actúa como filtro pasabajos y atenúa los armónicos agudos, dejando un canto más opaco. Pulsa otra vez para abrirlo.'
    },
    phaseB: {
      label: 'B · Pico abierto',
      params: { beak: { aperture: 0.96, beakMod: 0.9 } },
      explanation:
        'Paso B (Pico abierto, 96%): aumenta la radiación acústica de altas frecuencias; notarás más brillo auditivo y trazos más altos en el espectrograma.'
    }
  },
  {
    id: 'trachea-length',
    title: 'Tráquea: corta vs. larga',
    parts: ['trachea'],
    phaseA: {
      label: 'A · Tráquea corta',
      params: { trachea: { lengthFactor: 0.65, resonance: 0.85 } },
      explanation:
        'Paso A (Tráquea corta, 0.65x): el tubo resonador pequeño realza frecuencias medias-agudas (~2.9 kHz), típico de aves pequeñas. Pulsa de nuevo para alargarla.'
    },
    phaseB: {
      label: 'B · Tráquea larga',
      params: { trachea: { lengthFactor: 1.38, resonance: 0.92 } },
      explanation:
        'Paso B (Tráquea larga, 1.38x): la resonancia del tubo desciende hacia ~1.3 kHz, dando un cuerpo más profundo y nasal como en patos o gansos.'
    }
  },
  {
    id: 'airsacs-vibrato',
    title: 'Sacos aéreos y vibrato',
    parts: ['airsacs', 'head'],
    phaseA: {
      label: 'A · Aire suave y plano',
      params: {
        airsacs: { pressure: 0.55, tempo: 0.75 },
        head: { vibratoDepth: 0.04, vibratoRate: 6 }
      },
      explanation:
        'Paso A (Presión baja 55%, sin vibrato): sílabas pausadas, suaves y de contorno recto. Pulsa de nuevo para subir la presión de aire y el vibrato.'
    },
    phaseB: {
      label: 'B · Alta presión + vibrato',
      params: {
        airsacs: { pressure: 1.4, tempo: 1.45 },
        head: { vibratoDepth: 0.92, vibratoRate: 18 }
      },
      explanation:
        'Paso B (Presión 140% y vibrato intenso): frases rápidas con mayor amplitud y una clara ondulación en zigzag sobre las líneas del espectrograma.'
    }
  }
];

export const ECOSYSTEM_SCENES = [
  {
    id: 'llanos',
    title: '🌅 Amanecer Venezolano',
    species: ['turpial', 'paraulata', 'cristofue'],
    desc: 'Tres cantores emblemáticos comparten la mañana alternando silbidos aflautados (1.9 kHz), repertorio imitado y llamados nasales trisilábicos.'
  },
  {
    id: 'spectrum',
    title: '📊 Partición de Espectro',
    species: ['buho', 'turpial', 'colibri'],
    desc: 'Demostración pura del Nicho Acústico: el Búho ocupa los graves (~330 Hz), el Turpial la banda media (~2 kHz) y el Colibrí los agudos (>6 kHz) sin solaparse.'
  },
  {
    id: 'caracas',
    title: '🏙️ Valle Urbano (Caracas)',
    species: ['guacamaya', 'cristofue', 'cardenalito'],
    desc: 'Prueba subir el ruido urbano abajo: observa cómo el tráfico (80–600 Hz) enmascara antes a especies graves que a los trinos agudos del Cardenalito.'
  },
  {
    id: 'wetland',
    title: '🌊 Humedal y Costa',
    species: ['goose', 'duck', 'gaviota'],
    desc: 'Contraste entre resonadores largos de formantes nasales graves (ganso y pato en lagunas) frente al llamado agudo y brillante de la gaviota sobre el oleaje costero.'
  }
];
