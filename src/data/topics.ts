export const topics = [
  {
    id: 1, title: 'JavaScript', description: 'Fundamentos del lenguaje y su uso en el navegador.', icon: 'Braces', folder: 'JavaScript', sourceTopic: 2,
    presentation: 'El recorrido parte de variables, operadores, funciones y estructuras de control; continúa con eventos y objetos del navegador, y aplica el DOM y la validación de formularios en ejercicios prácticos.',
  },
  {
    id: 2, title: 'Ajax', description: 'Intercambio asíncrono de datos entre el navegador y el servidor.', icon: 'RefreshCw', folder: 'Ajax', sourceTopic: 4,
    presentation: 'Se estudia cómo intercambiar datos con el servidor sin recargar la página: desde la diferencia entre comunicación síncrona y asíncrona y las peticiones XMLHttpRequest hasta el tratamiento de respuestas y la actualización del DOM.',
  },
  {
    id: 3, title: 'jQuery', description: 'Selección y manipulación del DOM, eventos, efectos y plugins.', icon: 'Code2', folder: 'JQuery', sourceTopic: 3,
    presentation: 'jQuery simplifica tareas habituales de JavaScript: seleccionar y modificar elementos, responder a eventos y crear efectos; el tema también recorre peticiones Ajax, plugins y widgets para ampliar la interfaz.',
  },
  {
    id: 4, title: 'TypeScript', description: 'Primeros pasos con tipos, compilación y clases sobre JavaScript.', icon: 'FileCode2', folder: 'Typescript', sourceTopic: 5,
    presentation: 'A partir de la relación de TypeScript con JavaScript y ECMAScript, se practica la compilación y el uso de tipos, variables, funciones y clases mediante ejercicios de programación.',
  },
  {
    id: 5, title: 'Herramientas Frontend', description: 'Herramientas que ayudan a desarrollar y mantener proyectos web.', icon: 'Wrench', folder: 'Herramientas Frontend', sourceTopic: 1,
    presentation: 'Se exploran herramientas del desarrollo Frontend —linters, bundlers, task runners, gestores de paquetes y editores— y se prepara una presentación para justificar cuáles convienen a un proyecto.',
  },
  {
    id: 6, title: 'Angular', description: 'Aplicaciones web con componentes, módulos y servicios.', icon: 'Layers3', folder: 'Angular', sourceTopic: 6,
    presentation: 'El recorrido parte de componentes, plantillas, directivas y Angular CLI, y avanza con módulos, rutas, servicios y pipes mediante ejercicios para crear y ampliar aplicaciones.',
  },
] as const;
export type Topic = typeof topics[number];
