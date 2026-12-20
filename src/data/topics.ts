export const topics = [
  {
    id: 1, title: 'JavaScript', description: 'Fundamentos del lenguaje y su uso en el navegador.', icon: 'Braces', folder: 'JavaScript', sourceTopic: 2,
    presentation: {
      intro: 'Vas a recorrer JavaScript desde sus fundamentos hasta su uso en páginas web, con ejemplos sobre funciones, eventos, formularios y objetos del navegador.',
      focus: ['Variables, operadores, funciones y estructuras de control.', 'Eventos y objetos del navegador para responder a acciones del usuario.', 'Formularios, validación, DOM y ejercicios prácticos.'],
    },
  },
  {
    id: 2, title: 'Ajax', description: 'Intercambio asíncrono de datos entre el navegador y el servidor.', icon: 'RefreshCw', folder: 'Ajax', sourceTopic: 4,
    presentation: {
      intro: 'Este tema muestra cómo pedir datos al servidor y actualizar una parte de la página sin recargarla por completo, conectando JavaScript con tecnologías web ya conocidas.',
      focus: ['Diferencias entre comunicación síncrona y asíncrona.', 'Peticiones con XMLHttpRequest y tratamiento de respuestas.', 'Actualización del DOM con los datos recibidos.'],
    },
  },
  {
    id: 3, title: 'jQuery', description: 'Selección y manipulación del DOM, eventos, efectos y plugins.', icon: 'Code2', folder: 'JQuery', sourceTopic: 3,
    presentation: {
      intro: 'Los apuntes presentan jQuery como una biblioteca para simplificar tareas habituales de JavaScript y crear interacciones web con menos código.',
      focus: ['Selección y modificación de elementos de la página.', 'Eventos, efectos y animaciones.', 'Ajax, plugins y widgets para ampliar la interfaz.'],
    },
  },
  {
    id: 4, title: 'TypeScript', description: 'Primeros pasos con tipos, compilación y clases sobre JavaScript.', icon: 'FileCode2', folder: 'Typescript', sourceTopic: 5,
    presentation: {
      intro: 'Vas a conocer TypeScript como una extensión de JavaScript que añade herramientas de tipado y organización, y practicarás la compilación y conceptos básicos de clases.',
      focus: ['Relación entre TypeScript, JavaScript y ECMAScript.', 'Instalación del compilador y generación de JavaScript.', 'Variables, funciones, clases y ejercicios de programación.'],
    },
  },
  {
    id: 5, title: 'Herramientas Frontend', description: 'Herramientas que ayudan a desarrollar y mantener proyectos web.', icon: 'Wrench', folder: 'Herramientas Frontend', sourceTopic: 1,
    presentation: {
      intro: 'Este bloque amplía el recorrido más allá de los lenguajes y bibliotecas: investigarás herramientas del ecosistema Frontend y prepararás una presentación para explicar cuáles usarías en un proyecto.',
      focus: ['Linters para detectar problemas en el código.', 'Bundlers, task runners y gestores de paquetes.', 'Editores y recursos para organizar el trabajo Frontend.'],
    },
  },
  {
    id: 6, title: 'Angular', description: 'Aplicaciones web con componentes, módulos y servicios.', icon: 'Layers3', folder: 'Angular', sourceTopic: 6,
    presentation: {
      intro: 'El material introduce Angular y propone construir aplicaciones pequeñas con TypeScript, avanzando desde componentes hasta módulos, navegación y servicios.',
      focus: ['Componentes, plantillas, directivas y Angular CLI.', 'Módulos, routing, servicios y pipes.', 'Ejercicios incrementales para crear y ampliar aplicaciones.'],
    },
  },
] as const;
export type Topic = typeof topics[number];
