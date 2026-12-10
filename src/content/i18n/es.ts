import type { Dict, ProjectCopy } from '../types';

export const dict: Dict = {
  tag: 'es',
  dir: 'ltr',
  name: 'Español (España)',
  meta: {
    title: 'EvoDev Solutions — El futuro a tu favor',
    description:
      'Estudio de software: plataformas web, apps para iOS y Android, software de escritorio para Windows, macOS y Linux, agentes de IA y herramientas de sistemas. Apps en App Store y Google Play y decenas de proyectos de código abierto.',
    workTitle: 'caso de estudio',
    servicesTitle: 'servicios',
  },
  nav: {
    skip: 'Saltar al contenido',
    work: 'Proyectos',
    services: 'Capacidades',
    openSource: 'Código abierto',
    lab: 'Lab',
    process: 'Proceso',
    studio: 'Estudio',
    contact: 'Contacto',
    start: 'Empezar un proyecto',
    menu: 'Menú',
    close: 'Cerrar',
    language: 'Idioma',
    theme: 'Cambiar entre tema claro y oscuro',
    home: 'EvoDev Solutions, inicio',
  },
  langSuggest: { text: 'Este sitio está disponible en español.', accept: 'Leer en español', dismiss: 'Descartar' },
  hero: {
    kicker: 'Estudio de software · web · móvil · escritorio · IA',
    title: 'El futuro a tu *favor*.',
    subtitle:
      'Diseñamos y desarrollamos aplicaciones web, experiencias móviles y productos digitales inteligentes excepcionales para empresas ambiciosas de todo el mundo.',
    ctaPrimary: 'Empezar un proyecto',
    ctaSecondary: 'Ver nuestros proyectos',
    figure: 'Capacidad',
    stats: ['apps publicadas', 'instalaciones', 'plataformas'],
    scroll: 'Desplazar',
    canvasLabel: 'Partículas que dibujan las plataformas para las que desarrollamos: web, móvil, escritorio, nube, IA y sistemas',
  },
  proof: {
    title: 'Entregado, no prometido',
    apps: 'apps publicadas en App Store y Google Play',
    installs: 'instalaciones en Google Play',
    projects: 'proyectos de código abierto',
    stars: 'estrellas en GitHub',
    platforms: 'plataformas: web, iOS, Android, Windows, macOS, Linux',
    note: 'Contado a partir de las fichas de las tiendas y los repositorios públicos el {date}.',
  },
  work: {
    kicker: 'Proyectos destacados',
    title: 'Todas las plataformas, *un* mismo estándar.',
    intro:
      'Apps en las tiendas, software de escritorio, agentes de IA, herramientas de sistemas y plataformas web, todo diseñado y desarrollado por el estudio. Filtra por lo que quieras ver.',
    all: 'Todo',
    kinds: {
      mobile: 'Apps móviles',
      desktop: 'Software de escritorio',
      ai: 'IA y agentes',
      systems: 'Sistemas',
      tools: 'Herramientas para desarrolladores',
      web: 'Plataformas web',
    },
    platforms: {
      ios: 'iOS',
      ipados: 'iPadOS',
      android: 'Android',
      macos: 'macOS',
      windows: 'Windows',
      linux: 'Linux',
      web: 'Web',
      cli: 'Línea de comandos',
      extension: 'Extensión de navegador',
      'bare-metal': 'Bare metal',
    },
    links: { 'app-store': 'App Store', 'google-play': 'Google Play', source: 'Código', site: 'Sitio web' },
    stars: 'estrellas',
    installs: 'instalaciones',
    indexTitle: 'El índice completo',
    count: '{n} proyectos',
    showAll: 'Mostrar los {n} proyectos',
    items: {
      'english-dictation':
        'Práctica de comprensión y ortografía: 934 lecciones sin conexión, respuestas escritas a teclado o a mano y corrección inmediata.',
      'pdf-editor': 'Edita, firma, une, divide, comprime y escanea PDF por completo en el dispositivo. Los archivos nunca salen del teléfono.',
      'nano-cv': 'Un creador de currículums sin conexión con 50 plantillas, 46 idiomas, vista previa en directo y exportación a PDF.',
      dictado: 'Dictados en español sin conexión: escucha, escribe y revisa cada error.',
      lexicon: 'Dictado de palabras en seis idiomas, con corrección ortográfica y repaso espaciado.',
      mova: 'Entrenamiento de fuerza en casa con un entrenador 3D, rutinas de banco y mancuernas e historial local.',
      mindcraft: 'Entrenamiento mental sin conexión: memoria, concentración y lógica en 360 actividades.',
      mobarust: 'Una alternativa gratuita a MobaXterm: SSH, SFTP, SCP, terminales, túneles, puerto serie y administración remota.',
      postly: 'Un espacio de trabajo de APIs local para REST, GraphQL, SSE, WebSockets y gRPC, con colecciones que se versionan en Git.',
      klyndb: 'Un cliente de bases de datos para PostgreSQL, MySQL, MariaDB, SQLite y más: una alternativa abierta a DBeaver.',
      'pdf-editor-offline': 'Un editor de PDF nativo y su línea de comandos: lee, busca, reorganiza páginas y guarda copias verificadas.',
      'audio-capture': 'Un puesto de dictado: habla, revisa, edita y después copia o exporta la transcripción.',
      rustframe: 'Un framework para herramientas de escritorio local-first en TypeScript, con SQLite integrado e instaladores nativos.',
      rivet: 'Una plataforma de CI/CD autoalojada y una alternativa moderna a Jenkins para pipelines locales y remotos.',
      'storyboard-studio': 'Convierte briefs locales en historias estructuradas y presentaciones de PowerPoint editables.',
      marklight: 'Lectura cómoda de Markdown en la terminal o en una ventana propia, con recarga en directo.',
      universe: 'Ejecuta software que nunca se compiló para tu ordenador: traducción binaria entre x86-64, ARM64 y RISC-V.',
      droidless: 'Ejecuta apps de Android sin Android, ejecutando directamente su bytecode DEX.',
      rift: 'Contenedores Linux ligeros en macOS: un único binario, sin daemon y sin Docker Desktop.',
      noos: 'Un sistema operativo en ensamblador puro: cargador de arranque, paginación, sistema de archivos, tareas apropiativas y modo usuario.',
      lightclaw: 'Misiones del tamaño de un móvil para agentes de código locales: aprueba el plan y luego revisa pruebas, parches y comprobantes.',
      freecomputeruse: 'Un agente de navegador que aprende una tarea una vez, la repite en local sin llamadas al modelo y pregunta antes de enviar.',
      term_mcp_deepseek: 'Control del terminal para agentes de IA mediante MCP, con aprobación previa, análisis de riesgos y comprobantes firmados.',
      ragify: 'Una aplicación de chat que responde solo a partir de tus documentos y lo dice cuando la respuesta no está ahí.',
      'web-task-agent': 'Investigación web respaldada por pruebas que convierte preguntas confusas en paquetes de decisión reanudables.',
      remotionvidcreator: 'Convierte un tema o un brief en un vídeo explicativo renderizado en local.',
      'awesome-openclaw-examples': '300 flujos de agentes ejecutables con prompts, salidas de ejemplo, KPI y notas de seguridad.',
      explainit: 'Una extensión de navegador que explica cualquier texto seleccionado con un atajo de teclado.',
      'anthropic-web-client': 'Un cliente web para Claude: conversaciones, ajustes y una interfaz limpia.',
      'regex-for-humans': 'Escribe reglas en lenguaje natural y obtén una expresión regular de JavaScript que puedes inspeccionar y probar.',
      rjest:
        'Una alternativa a Jest impulsada por Rust y centrada en la compatibilidad con las suites de pruebas JavaScript y TypeScript existentes.',
      rusdox: 'Genera DOCX editables y sus PDF correspondientes a partir de datos estructurados o plantillas de Word, sin Office.',
      pyffmpegcore: 'Automatización de FFmpeg segura y explicable para Python, Node.js y CI, con salidas verificadas.',
      rustdroid: 'Convierte una build de Android en un informe de arranque inspeccionable antes de las pruebas de interfaz.',
      growthlab: 'Compara landing pages, ideas de contenido y experimentos de onboarding con comprobaciones locales.',
      metra: 'Lee, escribe y valida metadatos de archivos JPEG, TIFF, PNG, WebP, RAW y de audio.',
      docsmaker: 'Convierte documentación en Markdown en un sitio web HTML estático.',
      'text-to-powerpoint': 'Genera presentaciones de PowerPoint a partir de texto estructurado y plantillas.',
      audiodictations: 'Una aplicación web para practicar dictados, con niveles y seguimiento del progreso.',
      'school-management': 'Un sistema de gestión escolar: alumnos, clases, personal y administración.',
      ecommerce: 'Una plataforma de comercio electrónico: catálogo, carrito, pedidos y back office.',
      'echarts-react': 'Componentes de React que facilitan la visualización de datos con ECharts.',
      'reselect-for-react': 'Un componente de selección flexible y atractivo para React.',
    },
    featured: {
      'pdf-editor':
        'Un producto, todas las pantallas: el mismo kit de PDF sin conexión en iPhone, iPad, Mac y Android, además de un editor de escritorio nativo y una línea de comandos.',
      mobarust:
        'Rendimiento nativo para administradores de sistemas: sesiones, transferencia de archivos y túneles en una sola app para Windows, macOS y Linux.',
      'english-dictation':
        '5001 frases grabadas que funcionan sin conexión, en iOS y Android, con reconocimiento de escritura a mano para las respuestas.',
      lightclaw: 'Agentes de código que puedes supervisar desde el móvil: cada misión termina con pruebas, un parche y un comprobante verificable.',
    },
  },
  openSource: {
    kicker: 'Código abierto',
    title: 'Trece productos, *en vivo* en este sitio.',
    intro:
      'Productos interactivos desarrollados en abierto por el estudio, cada uno con su código público, pruebas en integración continua y una política de seguridad estricta. Ábrelos con un clic.',
    kinds: { tools: 'Herramientas para desarrolladores', systems: 'Sistemas y simulaciones', learning: 'Aprendizaje interactivo' },
    openDemo: 'Abrir el producto',
    source: 'Código fuente',
    caseStudy: 'Caso de estudio',
    nature: 'Producto del estudio · código abierto',
    demoLanguages: 'Disponible en inglés y francés',
    soonTitle: 'En el taller',
    soonText: 'Todavía no están publicados. Aparecerán aquí cuando estén listos para usarse.',
    soonLabel: 'En curso',
    stats: '{tests} pruebas automatizadas · {lines} líneas de TypeScript estricto · {zero} sin dependencias en tiempo de ejecución',
  },
  caseStudy: {
    back: 'Todos los proyectos',
    problem: 'El problema',
    approach: 'El enfoque',
    features: 'Funciones clave',
    challenges: 'Retos técnicos',
    architecture: 'Arquitectura',
    facts: 'Datos verificados',
    factsNote: 'Medidos a partir del repositorio; ninguna cifra de esta página está escrita a mano.',
    stack: 'Tecnologías',
    next: 'Proyecto siguiente',
    previous: 'Proyecto anterior',
    unitTests: 'pruebas unitarias',
    e2eTests: 'pruebas de extremo a extremo',
    jsGzip: 'KB de JavaScript comprimido',
    runtimeDeps: 'dependencias en tiempo de ejecución',
    none: 'ninguna',
    lines: 'líneas de TypeScript',
    commits: 'commits',
    ctaTitle: '¿Tienes un producto en mente?',
    ctaText: 'Ponemos el mismo cuidado en los proyectos de clientes. Cuéntanos qué quieres construir.',
    features_: {
      webgl2: 'WebGL2',
      canvas2d: 'Canvas 2D',
      svg: 'SVG',
      workers: 'Web Workers',
      'github-api': 'API REST de GitHub',
      'local-storage': 'Web Storage',
      indexeddb: 'IndexedDB',
      'web-audio': 'Web Audio',
      'pointer-events': 'Ratón y táctil',
      keyboard: 'Control por teclado',
      'animation-loop': 'Bucle de animación',
      clipboard: 'API del portapapeles',
      'file-api': 'Exportación de archivos',
    },
  },
  services: {
    kicker: 'Capacidades',
    title: 'Si funciona en una pantalla, *lo construimos*.',
    intro:
      'Ocho áreas de capacidad, un único estándar de ingeniería. Elige un área para ver qué abarca y los proyectos entregados que lo demuestran.',
    proof: 'Entregado',
    proofNone: 'Disponible bajo petición.',
    learnMore: 'Más sobre esta capacidad',
    outcomes: 'Lo que obtienes',
    pageCta: 'Hablemos de tu proyecto',
    others: 'Otras capacidades',
    items: {
      web: {
        title: 'Plataformas web y SaaS',
        lead: 'Aplicaciones web, plataformas SaaS y software de negocio que siguen siendo rápidos y mantenibles a medida que crecen.',
        list: ['Aplicaciones web a medida', 'Plataformas SaaS', 'Comercio electrónico y sistemas de negocio', 'MVP y producto para startups'],
        body: [
          'Construimos productos web tipados de principio a fin, probados en un navegador real, entregados con cabeceras de seguridad estrictas y medidos frente a presupuestos de rendimiento.',
          'Para una startup, eso significa un MVP que puede convertirse en el producto en lugar de tirarse. Para una empresa consolidada, software que tu equipo podrá seguir ampliando durante años.',
        ],
        outcomes: [
          'Una arquitectura pensada para los próximos tres años, no para la próxima demo',
          'Pruebas automatizadas e integración continua desde la primera semana',
          'Documentación y un código que tu propio equipo puede asumir',
        ],
      },
      mobile: {
        title: 'Apps para iOS y Android',
        lead: 'Apps para iPhone, iPad y móviles Android, publicadas en las tiendas y pensadas para funcionar incluso sin conexión.',
        list: ['Apps para iOS y iPadOS', 'Apps para Android', 'Productos móviles offline-first', 'Publicación en tiendas y gestión de versiones'],
        body: [
          'El móvil se diseña como una experiencia propia: gestos táctiles, alcance del pulgar, estados sin conexión, áreas seguras y animaciones que cuidan la batería.',
          'Nuestras propias apps están en App Store y Google Play, así que la publicación, las revisiones, las fichas y las actualizaciones forman parte del trabajo, no son un añadido de última hora.',
        ],
        outcomes: [
          'Un plan de plataformas argumentado a partir de tus limitaciones',
          'Interfaces diseñadas para el tacto, de los gestos a los paneles',
          'Builds, fichas y un proceso de publicación listos para las tiendas',
        ],
      },
      desktop: {
        title: 'Software de escritorio',
        lead: 'Aplicaciones de escritorio nativas para Windows, macOS y Linux: arranque rápido, poca memoria y trato seguro de los archivos locales.',
        list: [
          'Apps de escritorio multiplataforma',
          'Rendimiento nativo con Rust',
          'Herramientas locales y sin conexión',
          'Instaladores y actualizaciones automáticas',
        ],
        body: [
          'Desarrollamos software de escritorio con Rust y toolkits modernos como Tauri y egui: instaladores pequeños, arranque instantáneo y una fracción de la memoria de una app Electron típica.',
          'Los archivos se quedan en el equipo salvo que el usuario decida lo contrario, con permisos explícitos para todo lo que toca la red.',
        ],
        outcomes: [
          'Un único código entregado en Windows, macOS y Linux',
          'Instaladores firmados y una vía de actualización',
          'Datos locales tratados de forma segura y predecible',
        ],
      },
      ai: {
        title: 'Agentes de IA y automatización',
        lead: 'Modelos de lenguaje, agentes y automatización integrados donde eliminan trabajo real, con las personas siempre al mando.',
        list: [
          'Integración de IA en productos existentes',
          'Agentes y automatización de flujos de trabajo',
          'Búsqueda sobre tus documentos (RAG)',
          'Servidores MCP e integraciones de herramientas',
        ],
        body: [
          'Integramos la IA donde ayuda de forma medible: redactar, clasificar, extraer, asistir. Los planes se aprueban antes de ejecutarse y cada acción deja un registro que puedes comprobar.',
          'Los costes tienen un tope, las claves se quedan en el servidor, las respuestas se basan en tus datos y cada función tiene un plan B cuando el modelo se equivoca o no está disponible.',
        ],
        outcomes: [
          'Casos de uso ordenados por valor y riesgo',
          'Pasos de aprobación y registros de auditoría integrados',
          'Calidad de las respuestas evaluada antes del lanzamiento',
        ],
      },
      cloud: {
        title: 'Backend, nube y DevOps',
        lead: 'APIs, sistemas backend, pipelines e infraestructura dimensionados para tu tráfico y tu presupuesto reales.',
        list: ['Desarrollo de APIs y backend', 'Arquitectura en la nube', 'Pipelines de CI/CD y contenedores', 'Modernización de sistemas heredados'],
        body: [
          'Diseñamos APIs en torno a tu negocio, modelamos los fallos de forma explícita (tiempos de espera, reintentos, colas) y probamos el comportamiento que importa, no solo el caso ideal.',
          'Cada despliegue debería ser aburrido: automatizado, repetible y reversible, con entornos de previsualización y monitorización desde el primer día.',
        ],
        outcomes: [
          'APIs documentadas y versionadas',
          'Pipelines automatizados de build, pruebas y despliegue',
          'Un plan de migración que nunca detiene el negocio',
        ],
      },
      systems: {
        title: 'Sistemas y rendimiento',
        lead: 'Ingeniería de bajo nivel cuando importa: runtimes, emuladores, contenedores, compiladores y código que tiene que ser rápido.',
        list: [
          'Ingeniería en Rust y Zig',
          'Runtimes, emulación y virtualización',
          'Optimización del rendimiento',
          'Trabajo a nivel de sistema operativo',
        ],
        body: [
          'Hemos escrito traductores binarios, un runtime de Android, un motor de contenedores y un sistema operativo en ensamblador. Esa profundidad se nota en los productos cotidianos como velocidad y fiabilidad.',
          'Cuando un producto va lento, primero medimos y luego corregimos el verdadero cuello de botella, hasta la disposición de memoria y las llamadas al sistema si hace falta.',
        ],
        outcomes: ['Perfilado antes de cualquier reescritura', 'Módulos nativos donde compensan', 'Mejoras de rendimiento medidas y reproducibles'],
      },
      automation: {
        title: 'Herramientas para desarrolladores y automatización',
        lead: 'Herramientas de línea de comandos, flujos de documentos y herramientas internas que convierten el trabajo repetitivo en un único comando fiable.',
        list: [
          'Herramientas internas y CLI',
          'Generación de documentos (DOCX, PDF, PPTX)',
          'Pipelines de medios y datos',
          'Herramientas de pruebas y CI',
        ],
        body: [
          'Una buena herramienta explica lo que va a hacer antes de hacerlo y deja pruebas después. Las nuestras previsualizan su plan, verifican su resultado y guardan un comprobante.',
          'Automatizamos el trabajo que tu equipo repite cada semana: informes, documentos, procesamiento de medios, publicaciones, comprobaciones.',
        ],
        outcomes: [
          'Horas de trabajo manual sustituidas por un comando',
          'Resultados verificables, no scripts silenciosos',
          'Herramientas que tu equipo puede ejecutar y ampliar',
        ],
      },
      design: {
        title: 'Diseño de producto y 3D',
        lead: 'Diseño UI/UX, design systems y experiencias 3D en tiempo real o interactivas que explican tanto como impresionan.',
        list: ['Diseño UI/UX', 'Design systems', 'Experiencias 3D e interactivas', 'Visualización de datos'],
        body: [
          'Diseñamos interfaces que hacen comprensible lo complejo y luego las desarrollamos nosotros mismos, para que nada se pierda entre la maqueta y el producto.',
          'En el trabajo interactivo y 3D escribimos el renderizado cuando importa (WebGL2, Canvas, SVG), con alternativas y soporte de movimiento reducido.',
        ],
        outcomes: [
          'Un design system con tokens, componentes y estados',
          'Prototipos probados antes de desarrollarse',
          'Experiencias interactivas que siguen siendo rápidas en dispositivos corrientes',
        ],
      },
    },
  },
  lab: {
    kicker: 'El Lab',
    title: 'Pequeños experimentos, ingeniería *real*.',
    intro:
      'Experimentos que funcionan, escritos para este sitio en TypeScript puro. Cada uno solo se carga cuando lo inicias y se pausa cuando sale de la pantalla.',
    run: 'Ejecutar',
    pause: 'Pausa',
    resume: 'Reanudar',
    reset: 'Reiniciar',
    loading: 'Cargando…',
    unsupported: 'Este experimento necesita un canvas, y tu navegador no lo ha proporcionado.',
    more: '¿Quieres el laboratorio grande? Trece productos completos están en vivo en este sitio.',
    items: {
      flow: {
        title: 'Campo de flujo',
        text: 'Miles de partículas siguen un campo vectorial construido con ruido en capas.',
        hint: 'Mueve el puntero o toca para agitar el campo.',
      },
      cloth: {
        title: 'Tela de Verlet',
        text: 'Una tela de masas puntuales y restricciones, integrada con pasos de Verlet.',
        hint: 'Arrastra para tirar; doble clic o pulsación larga para cortar.',
      },
      path: {
        title: 'Búsqueda de caminos A*',
        text: 'La búsqueda A* encuentra el camino más corto alrededor de los muros que dibujes.',
        hint: 'Dibuja muros y mira cómo se adapta la búsqueda.',
      },
      flock: {
        title: 'Bandada',
        text: 'Los boids siguen tres reglas locales: separación, alineación y cohesión.',
        hint: 'Mueve el puntero para atraer la bandada.',
      },
    },
  },
  process: {
    kicker: 'Cómo trabajamos',
    title: 'Ocho pasos, *sin* sorpresas.',
    intro: 'Un método pensado para eliminar riesgos pronto, mantenerte informado y entregar software que sigue funcionando después del lanzamiento.',
    steps: [
      {
        title: 'Descubrimiento y requisitos',
        value: 'Conocemos tu negocio, tus usuarios y tus limitaciones antes de hablar de tecnología.',
        deliverables: 'Objetivos, usuarios, limitaciones, criterios de éxito',
      },
      {
        title: 'Estrategia de producto',
        value: 'Decidimos qué construir primero, qué dejar fuera y cómo sabremos que funciona.',
        deliverables: 'Alcance, hoja de ruta, prioridades',
      },
      {
        title: 'Diseño UX / UI',
        value: 'Flujos e interfaces se diseñan y prueban antes de que el código los haga caros de cambiar.',
        deliverables: 'Flujos, prototipos, design system',
      },
      {
        title: 'Arquitectura de software',
        value: 'Elegimos la arquitectura más sencilla que cumple los requisitos reales y dejamos las decisiones por escrito.',
        deliverables: 'Arquitectura, modelo de datos, registro de decisiones',
      },
      {
        title: 'Desarrollo',
        value: 'Iteraciones cortas, software que funciona cada semana y un enlace de previsualización para cada cambio.',
        deliverables: 'Funciones en incrementos listos para producción',
      },
      {
        title: 'Pruebas y calidad',
        value: 'Pruebas automatizadas en un navegador real y controles de accesibilidad y rendimiento en cada cambio.',
        deliverables: 'Suites de pruebas, auditorías, correcciones',
      },
      {
        title: 'Despliegue',
        value: 'Publicaciones automatizadas y reversibles, con cabeceras de seguridad y monitorización desde el primer día.',
        deliverables: 'Pipelines, entornos, lanzamiento',
      },
      {
        title: 'Mantenimiento y evolución',
        value: 'Mantenemos el producto sano y lo hacemos evolucionar con lo que nos enseñan tus usuarios.',
        deliverables: 'Actualizaciones, mediciones, nuevas iteraciones',
      },
    ],
  },
  studio: {
    kicker: 'El estudio',
    title: 'Un estudio, *todas* las plataformas.',
    intro:
      'EvoDev Solutions diseña, desarrolla y publica software para la web, los móviles, los ordenadores y los servidores. Estrategia, diseño, ingeniería y lanzamiento están bajo el mismo techo, así que nada se pierde entre ellos.',
    partner:
      'Trabajamos como socio técnico: cuestionamos el brief, explicamos las ventajas e inconvenientes con claridad y seguimos siendo responsables después del lanzamiento. Trabajamos en remoto con clientes de todo el mundo, en inglés o en francés.',
    principlesTitle: 'Cómo construimos',
    principles: [
      ['Nativo donde importa', 'Rust y Zig para las partes que deben ser rápidas y ligeras; el toolkit adecuado para cada plataforma.'],
      ['Local y privado', 'Nuestras apps funcionan sin conexión y guardan los archivos en el dispositivo salvo que el usuario decida lo contrario.'],
      ['Probado antes de prometido', 'Pruebas unitarias y de extremo a extremo en integración continua; resultados reproducibles.'],
      ['Seguro por defecto', 'Políticas de seguridad estrictas, pasos de aprobación para las acciones de IA y secretos guardados en el servidor.'],
      ['Accesible', 'Teclado, lectores de pantalla y movimiento reducido forman parte de la definición de terminado.'],
      ['Multilingüe', 'Productos disponibles en hasta 46 idiomas; este sitio, en doce.'],
    ],
    ecosystemTitle: 'El ecosistema tecnológico',
    ecosystemIntro: 'Tecnologías usadas en los proyectos anteriores, con el número de proyectos que usan cada una. Selecciona una para ver dónde.',
    ecosystemHint: 'Selecciona una tecnología',
    usedIn: 'Usada en {n} proyectos',
    categories: {
      languages: 'Lenguajes',
      apps: 'Escritorio y móvil',
      web: 'Web y gráficos',
      ai: 'IA y datos',
      infra: 'Infraestructura y sistemas',
      quality: 'Calidad y entrega',
    },
  },
  contact: {
    kicker: 'Empezar un proyecto',
    title: 'Cuéntanos qué quieres *construir*.',
    intro: 'Cinco pasos breves. Te llevará unos dos minutos y recibirás una respuesta personal, no una secuencia automática.',
    stepLabels: ['Proyecto', 'Objetivos', 'Alcance', 'Presupuesto y plazos', 'Contacto'],
    stepOf: 'Paso {n} de {total}',
    typeQuestion: '¿Qué tipo de proyecto es?',
    types: {
      web: 'Aplicación web',
      saas: 'Plataforma SaaS',
      mobile: 'App móvil',
      ai: 'IA o automatización',
      desktop: 'App de escritorio',
      backend: 'API o backend',
      modernization: 'Modernización',
      experience: 'Experiencia 3D o interactiva',
      other: 'Otra cosa',
    },
    goalsQuestion: '¿Qué debe conseguir para tu negocio?',
    goalsPlaceholder: 'Por ejemplo: sustituir las hojas de cálculo por un portal de clientes para procesar los pedidos el mismo día.',
    platformsQuestion: '¿Qué plataformas?',
    platforms: {
      web: 'Web',
      ios: 'iOS',
      android: 'Android',
      windows: 'Windows',
      macos: 'macOS',
      linux: 'Linux',
      api: 'Solo API',
      unsure: 'Aún no lo sé',
    },
    featuresQuestion: '¿Qué funciones importan?',
    features: {
      accounts: 'Cuentas de usuario',
      payments: 'Pagos',
      dashboard: 'Paneles y analítica',
      ai: 'Funciones de IA',
      integrations: 'Integraciones y APIs',
      admin: 'Panel de administración',
      realtime: 'Colaboración en tiempo real',
      offline: 'Modo sin conexión',
      i18n: 'Varios idiomas',
    },
    featuresOther: '¿Algo más que deba hacer?',
    budgetQuestion: '¿Qué presupuesto tienes en mente?',
    budgetNote: 'En euros o su equivalente en tu moneda. Solo nos ayuda a proponer el alcance adecuado.',
    budgets: { b1: 'Menos de 10k', b2: '10k – 25k', b3: '25k – 50k', b4: '50k – 100k', b5: 'Más de 100k', undecided: 'Aún sin decidir' },
    timelineQuestion: '¿Cuándo te gustaría lanzarlo?',
    timelines: { asap: 'En menos de un mes', q1: 'En 1–3 meses', q2: 'En 3–6 meses', later: 'En más de 6 meses', flexible: 'Flexible' },
    name: 'Tu nombre',
    email: 'Correo electrónico',
    company: 'Empresa',
    country: 'País',
    details: '¿Algo más que debamos saber?',
    detailsPlaceholder: 'Enlaces, sistemas existentes, limitaciones, plazos…',
    optional: 'opcional',
    consent: 'Acepto que EvoDev Solutions conserve estos datos para responder a mi solicitud.',
    privacy: 'Enviado por HTTPS con Google Forms. Solo se usa para responderte; nunca se comparte ni se vende.',
    back: 'Atrás',
    next: 'Continuar',
    review: 'Revisar',
    submit: 'Enviar la solicitud',
    sending: 'Enviando…',
    summary: 'Tu solicitud',
    edit: 'Editar',
    successTitle: 'Solicitud recibida.',
    successText: 'Gracias. Recibirás una respuesta personal del ingeniero, no una secuencia automática.',
    errorTitle: 'No se ha podido enviar la solicitud.',
    errorText: 'No se ha perdido nada: tus respuestas siguen aquí. Vuelve a intentarlo en un momento.',
    retry: 'Reintentar',
    required: 'Rellena este campo.',
    invalidEmail: 'Introduce una dirección de correo válida.',
    chooseOne: 'Elige al menos una opción.',
    tooFast: 'Ha sido muy rápido. Revisa tus respuestas y vuelve a enviar.',
    honeypot: 'Deja este campo vacío',
  },
  footer: {
    tagline: 'Estudio de software para web, móvil, escritorio e IA, con clientes de todo el mundo.',
    built:
      'Este sitio es su propio caso de estudio: TypeScript estricto, WebGL2 escrito a mano, sin framework ni dependencias en tiempo de ejecución.',
    source: 'Lee su código',
    languages: 'Idiomas',
    rights: 'EvoDev Solutions. Proyectos de código abierto bajo sus propias licencias.',
    status: 'Productos de código abierto',
  },
  thanks: {
    title: 'Solicitud recibida.',
    text: 'Gracias. Recibirás una respuesta personal del estudio, no una secuencia automática.',
    home: 'Volver a la página de inicio',
  },
  notFound: {
    title: 'Esta página no existe.',
    text: 'Puede que el enlace sea antiguo o que la página se haya movido.',
    home: 'Volver a la página de inicio',
  },
};

export const projects: Record<string, ProjectCopy> = {
  codecity: {
    summary:
      'Cualquier repositorio de GitHub como una ciudad 3D explorable: los archivos son torres, las carpetas son barrios, las importaciones son arcos de luz.',
    problem:
      'Un árbol de archivos dice qué hay en un repositorio, no qué forma tiene: dónde está el peso, qué rincones son profundos, en qué archivos se apoya todo lo demás.',
    approach:
      'CodeCity lee un repositorio público con tres peticiones a la API de GitHub, lo dispone como un treemap cuadriculado anidado y dibuja cada archivo como una instancia de un único cubo en WebGL2.',
    features: [
      'Las carpetas se convierten en barrios y los archivos en torres; la altura sigue el tamaño en escala logarítmica',
      'Color por lenguaje, función o profundidad; skyline o mapa plano',
      'Selecciona un archivo para trazar sus importaciones locales como arcos de luz animados',
      'URLs que se pueden compartir y exportación a PNG con un clic',
    ],
    challenges: [
      'Miles de edificios en una sola llamada de dibujo instanciada, con ventanas iluminadas procedurales que no parpadean',
      'Selección sin lectura de la GPU: pruebas de rayo contra cajas en la CPU a partir de la disposición',
    ],
    architecture: ['API REST de GitHub', 'Modelo de árbol', 'Treemap cuadriculado', 'Buffers de instancias', 'Renderizador WebGL2'],
  },
  devdna: {
    summary: 'El código genético de un desarrollador de GitHub: una doble hélice viva, un arquetipo explicado y tarjetas para compartir.',
    problem:
      'Un perfil de GitHub es una lista de repositorios. Dice poco sobre cómo construye alguien, qué prefiere y cómo ha cambiado con el tiempo.',
    approach:
      'DevDNA hace como máximo siete peticiones a la API pública por perfil, las analiza con funciones puras probadas y lo dibuja todo en SVG, reutilizado para la página y las exportaciones.',
    features: [
      'Una doble hélice con un par de bases por cada repositorio original',
      'Un arquetipo construido a partir de ocho rasgos, cada uno con su regla exacta y su valor medido',
      'Un estudio de tarjetas: cuatro temas, dos formatos, exportación a PNG o SVG',
      'Peticiones en caché durante una hora para respetar los límites de la API',
    ],
    challenges: [
      'Animar la hélice en su sitio para que el hover y el foco del teclado sobrevivan a cada fotograma',
      'Exportaciones autónomas: avatares incrustados, SVG dibujado en un canvas y guardado como PNG',
    ],
    architecture: ['API REST de GitHub', 'Análisis puro', 'Generadores SVG', 'Hélice en vivo', 'Exportación PNG / SVG'],
  },
  systemlab: {
    summary: 'Dibuja una arquitectura distribuida y mira cómo una simulación en vivo la pone a prueba: cachés, réplicas, colas, fallos.',
    problem:
      'Las ventajas e inconvenientes de los sistemas distribuidos suelen explicarse con diagramas estáticos. Cachés, réplicas y colas solo cobran sentido cuando las ves bajo carga y con fallos.',
    approach:
      'Un motor de eventos discretos con semilla se ejecuta en un Web Worker. Cada componente es un pequeño modelo de colas, y las peticiones fluyen como partículas por los cables que dibujas.',
    features: [
      'Arrastra clientes, balanceadores de carga, servicios, cachés, colas y bases de datos a un lienzo',
      'Tráfico de hasta 20 000 peticiones por segundo, con latencias p50, p95 y p99',
      'Desactiva cualquier componente y observa la conmutación por error, la promoción y el autoescalado',
      'Seis escenarios guiados con objetivos medibles y soluciones de referencia',
    ],
    challenges: [
      'Una simulación determinista fuera del hilo principal, para que la interfaz siga fluida',
      'Escenarios probados: la CI comprueba que cada uno empieza roto y que su solución cumple el objetivo',
    ],
    architecture: ['Editor de diagramas', 'Web Worker', 'Motor de eventos', 'Modelos de colas', 'Métricas en vivo'],
  },
  agentoffice: {
    summary:
      'Una empresa de software dirigida por agentes: planificación, kanban, revisiones, pruebas y lanzamientos en una oficina virtual en vivo.',
    problem:
      'Cómo entrega realmente un equipo de software, desde la planificación hasta la revisión, las pruebas y el lanzamiento, es difícil de imaginar a partir de un backlog.',
    approach:
      'Un motor por ticks con semilla avanza un minuto simulado cada vez mientras cinco roles planifican, desarrollan, revisan, prueban y publican en una oficina virtual.',
    features: [
      'Un kanban del backlog a terminado, con bucles de retrabajo por cambios de revisión y errores',
      'Arrastra una historia sobre un desarrollador para asignársela',
      'Reproduce un proyecto terminado minuto a minuto, con tiempo de ciclo y ocupación',
      'Opcional: Claude reescribe los mensajes de los agentes con tu propia clave de Anthropic',
    ],
    challenges: [
      'Ejecuciones reproducibles: el azar vive en el estado, así que los mismos ajustes reproducen el mismo proyecto',
      'Llamar a un proveedor de IA desde el navegador de forma segura: la clave se queda en memoria y las llamadas tienen un tope',
    ],
    architecture: ['Brief y ajustes', 'Motor por ticks', 'Comportamiento de los agentes', 'Kanban y cronología', 'Reproducción'],
  },
  evoos: {
    summary: 'Un entorno de escritorio completo en una pestaña del navegador: ventanas, sistema de archivos virtual, shell y JavaScript aislado.',
    problem: 'Usamos un sistema operativo a diario sin verlo trabajar: ventanas, archivos, shell y programas siguen siendo una caja negra.',
    approach:
      'Un entorno de escritorio reconstruido en una pestaña, con un disco virtual persistente, una gramática de shell real y un ejecutor de JavaScript aislado, de código abierto.',
    features: [
      'Ventanas que se arrastran y redimensionan, con navegación por teclado',
      'Un disco virtual en IndexedDB que sobrevive a la recarga, con exportación e importación JSON',
      'Un shell con tuberías, redirecciones, comodines, historial y autocompletado',
      'Un editor que ejecuta JavaScript en un worker aislado, detenido a los 3 segundos',
    ],
    challenges: [
      'Ejecutar el código del usuario con seguridad: un worker sin red y un límite de tiempo estricto',
      'Un analizador de órdenes que maneja comillas, tuberías y redirecciones como un shell POSIX',
    ],
    architecture: ['Gestor de ventanas', 'Sistema de archivos virtual', 'Shell y órdenes', 'Aplicaciones', 'Worker aislado'],
  },
  'ai-inside': {
    summary: 'Dentro de un pequeño transformer: tokenización, embeddings, atención y elección del siguiente token, paso a paso.',
    problem: 'Los modelos de lenguaje se explican con metáforas. Tokens, atención y muestreo quedan ocultos tras un chat.',
    approach:
      'Un pequeño transformer escrito desde cero en TypeScript funciona en el navegador y muestra cada paso de su cálculo, de los bytes al siguiente token.',
    features: [
      'Tokenización BPE que reconstruye cualquier texto, emoji incluidos',
      'Embeddings de token y de posición, dimensión a dimensión',
      'Una matriz de atención causal para cada capa y cabeza',
      'Probabilidades del siguiente token con temperatura, top-k y top-p',
    ],
    challenges: [
      'Cálculo tensorial sin bibliotecas: producto de matrices, softmax, layer norm y GELU sobre arrays tipados',
      'Ser honestos: los pesos salen de una semilla fija, no están entrenados, y la página lo dice',
    ],
    architecture: ['Tokenizador', 'Embeddings', 'Capas de atención', 'Muestreo', 'Traza y vistas'],
  },
  netvision: {
    summary: 'Cada paquete de la carga de una página, paso a paso: DNS, TCP, TLS y HTTP a través de routers, cortafuegos y balanceadores de carga.',
    problem: 'Cargar una página web implica DNS, TCP, TLS y HTTP en una docena de máquinas, y casi nadie lo ha visto ocurrir.',
    approach:
      'Un modelo de red educativo anima cada paquete por su ruta real, con una explicación en lenguaje claro y un inspector de paquetes en cada paso.',
    features: [
      'Un mapa de red desde el portátil hasta la jerarquía DNS, la red troncal y el balanceador de carga',
      'DNS, el handshake TCP, TLS 1.3 y HTTP, paquete a paquete',
      'Una cascada con la duración de cada fase',
      'Rómpelo: corta enlaces, añade pérdidas de wifi, bloquea un puerto, añade un proxy',
    ],
    challenges: [
      'Recalcular rutas cuando se corta un enlace y modelar las retransmisiones con pérdida de paquetes',
      'Órdenes de magnitud realistas sin fingir ser una medición en vivo',
    ],
    architecture: ['Escenario', 'Topología y enrutamiento', 'Pasos del protocolo', 'Animación de paquetes', 'Inspector'],
  },
  'computer-inside': {
    summary: 'Mira dentro de un procesador: ensambla, avanza y rebobina una CPU de 8 bits inventada y luego resuelve retos.',
    problem:
      'Los procesadores se explican con diagramas de bloques. Búsqueda, decodificación y ejecución siguen siendo abstractas hasta que puedes recorrerlas tú mismo.',
    approach:
      'Un procesador de 8 bits inventado con su propio juego de instrucciones, un ensamblador de dos pasadas y un depurador que deshace cualquier instrucción con exactitud.',
    features: [
      'Ensambla programas con etiquetas, comentarios y directivas',
      'Avanza paso a paso por la búsqueda, la decodificación y la ejecución, con registros, banderas y memoria',
      'Retrocede hasta 5000 pasos de historial',
      'Retos verificados dentro de un presupuesto de pasos',
    ],
    challenges: [
      'Deshacer con exactitud: cada paso devuelve una traza y un registro de deshacer que cubre memoria, salida y entrada',
      '27 códigos de operación y seis formatos de operandos, con errores de ensamblado numerados por línea',
    ],
    architecture: ['Ensamblador', 'Juego de instrucciones', 'Búsqueda · decodificación · ejecución', 'Registro de memoria', 'Depurador'],
  },
  'earth-timeline': {
    summary:
      'Doce mil años de historia humana en un globo que puedes girar: avanza en el tiempo y mira cómo se iluminan los acontecimientos donde ocurrieron.',
    problem:
      'La historia suele enseñarse como listas de fechas, sin una idea de dónde y cuándo ocurrieron los acontecimientos unos respecto a otros.',
    approach:
      'Cuarenta y ocho acontecimientos bilingües en un globo ortográfico dibujado en canvas, con una escala de tiempo que da más espacio a los siglos recientes que al pasado remoto.',
    features: [
      'Un deslizador desde el 10 000 a. C. hasta hoy, o reproduce la línea de tiempo',
      'Arrastra el globo o usa las flechas; los acontecimientos seleccionados giran hasta quedar a la vista',
      'Filtra por tema y busca en inglés o en francés',
      'Comparte una vista: el año y el acontecimiento viven en la URL',
    ],
    challenges: [
      'Proyección ortográfica, rotación al arrastrar y detección de clics escritas a mano',
      'Una escala de tiempo por tramos que mantiene legibles 12 000 años en un solo deslizador',
    ],
    architecture: ['Conjunto de acontecimientos', 'Escala de tiempo', 'Proyección', 'Globo en canvas', 'Estado en la URL'],
  },
  'physics-universe': {
    summary: 'Un laboratorio de física en tu navegador: lanza un proyectil, balancea un péndulo, haz rebotar un muelle y compara con las fórmulas.',
    problem: 'Las fórmulas de física se aprenden en papel y rara vez se comparan con lo que hace realmente una simulación.',
    approach:
      'Cuatro experimentos integrados con un método de Runge–Kutta de cuarto orden, medidos en vivo y comparados con las fórmulas de los libros de texto.',
    features: [
      'Proyectil, péndulo, muelle y colisiones',
      'Ajusta velocidad, ángulo, gravedad y rozamiento del aire',
      'Valores medidos junto a los teóricos',
      'Lecturas de energía para ver qué se conserva',
    ],
    challenges: [
      'Cálculo numérico estable con un integrador RK4 e impulsos de colisión',
      'Periodos y alcances medidos a partir de la propia simulación',
    ],
    architecture: ['Parámetros', 'Integrador RK4', 'Modelos físicos', 'Mediciones', 'Canvas'],
  },
  'git-universe': {
    summary: 'Aprende Git practicando, sobre un grafo de commits que puedes ver: commits, ramas, merges, rebases y el reflog.',
    problem: 'Git se aprende con comandos cuyo efecto sobre el grafo de commits permanece invisible.',
    approach: 'Un modelo puro de los commits como grafo, con las ramas y HEAD como punteros, dibujado en SVG después de cada comando.',
    features: [
      'Commit, branch y switch, incluido un HEAD separado',
      'Merge: avance rápido, commit de fusión o marcadores de conflicto',
      'Rebase, con nuevos hashes para los commits reaplicados',
      'Reset, revert y un reflog de cada movimiento',
    ],
    challenges: [
      'Cada comando es una función pura del estado del repositorio, lo que facilita las pruebas',
      'Disponer el grafo de commits para que las ramas sigan siendo legibles',
    ],
    architecture: ['Comandos', 'Modelo puro', 'Grafo de commits', 'Disposición SVG', 'Reflog'],
  },
  'sql-xray': {
    summary: 'Entiende qué hace una base de datos con tu consulta: tokens, plan, búsquedas por índice y filas leídas en cada paso.',
    problem: 'Los desarrolladores escriben consultas sin ver qué hace la base de datos con ellas, así que los índices y los planes parecen magia.',
    approach:
      'Un pequeño motor didáctico con un tokenizador, un analizador, un planificador y un ejecutor que cuenta las filas que entran y salen de cada etapa.',
    features: [
      'Tokens, plan y etapas para cada consulta',
      'Activa un índice y compara las filas leídas',
      'Ejemplos que muestran filtrado, ordenación y límites',
      'Resultados calculados sobre una tabla de ejemplo',
    ],
    challenges: [
      'Una cadena completa de los tokens a la ejecución, lo bastante pequeña para explicarla',
      'Hacer visible el coste de un recorrido completo frente a una búsqueda por índice',
    ],
    architecture: ['Tokenizador', 'Analizador', 'Planificador', 'Ejecutor', 'Contadores por etapa'],
  },
  trafficlab: {
    summary:
      'Construye una ciudad y compara estrategias de semáforos: temporizadores fijos frente a semáforos adaptativos, medidos en tiempo de espera y flujo.',
    problem: 'Si los semáforos adaptativos superan a los temporizadores fijos suele discutirse, no medirse.',
    approach:
      'Una simulación con semilla de una ciudad en cuadrícula en la que los coches toman el camino más corto, y dos estrategias de semáforos comparadas con la misma demanda.',
    features: [
      'Reproduce, avanza paso a paso y reinicia la ciudad',
      'Temporizadores fijos o semáforos que se adaptan a las colas',
      'Demanda de tranquila a intensa',
      'Ambas estrategias comparadas durante 1500 pasos',
    ],
    challenges: [
      'Comparaciones justas: la misma demanda con semilla para ambas estrategias',
      'Pasos de simulación puros, probados con independencia del dibujo',
    ],
    architecture: ['Cuadrícula y demanda', 'Caminos más cortos', 'Estrategia de semáforos', 'Paso de simulación', 'Mediciones'],
  },
  'web-xray': {
    summary:
      'Pega una página web y ve su estructura, el esquema de encabezados y los avisos que importan: scripts bloqueantes, textos alternativos ausentes, campos sin etiqueta.',
    problem:
      'Los problemas de calidad de una página, como scripts bloqueantes, niveles de encabezado saltados o campos sin etiqueta, se esconden en el código fuente.',
    approach:
      'Funciones de análisis puras sobre cualquier documento, analizado con DOMParser, de modo que nada se ejecuta y nada sale del navegador.',
    features: [
      'Estructura: elementos, profundidad, imágenes, scripts, formularios y tamaño',
      'El esquema de encabezados, con los niveles saltados contados',
      'Avisos ordenados por importancia',
      'Dos páginas de ejemplo para empezar',
    ],
    challenges: ['Analizar HTML no fiable de forma segura: sin scripts, sin red', 'Convertir un informe en bruto en consejos ordenados y aplicables'],
    architecture: ['HTML pegado', 'DOMParser', 'Análisis', 'Avisos', 'Informe'],
  },
  algoverse: {
    summary:
      'Observa seis ordenaciones, dos búsquedas y tres recorridos de grafos paso a paso, hacia delante y hacia atrás, con una explicación en cada paso.',
    problem: 'Los algoritmos se enseñan con imágenes estáticas, cuando su comportamiento solo se ve si puedes recorrer cada paso.',
    approach:
      'Cada algoritmo registra instantáneas mientras se ejecuta; la interfaz las reproduce hacia delante y hacia atrás, con una explicación para cada paso.',
    features: [
      'Seis algoritmos de ordenación, búsqueda lineal y binaria',
      'Búsqueda en anchura, en profundidad y Dijkstra en una cuadrícula con muros y costes',
      'Reproduce, pausa y avanza o retrocede a tres velocidades',
      'Conjuntos de datos con semilla que se pueden reproducir',
    ],
    challenges: [
      'Registrar trazas para que la reproducción pueda ir hacia atrás con exactitud',
      'Un mismo bucle de búsqueda compartido por tres algoritmos de grafos',
    ],
    architecture: ['Datos con semilla', 'Algoritmo', 'Traza de instantáneas', 'Reproducción', 'Explicación'],
  },
};

export const soon: Record<string, string> = {
  evoos: 'Un entorno de escritorio completo dentro del navegador.',
  'ai-inside': 'Visualización interactiva de la inteligencia artificial y los modelos de lenguaje.',
};
