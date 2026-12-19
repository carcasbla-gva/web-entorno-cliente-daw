export const topics = [
  { id: 1, title: 'JavaScript', description: 'Consulta los documentos de JavaScript y manipulación del DOM.', icon: 'Braces', folder: 'JavaScript', sourceTopic: 2 },
  { id: 2, title: 'Ajax', description: 'Consultá los documentos de acceso asíncrono e intercambio de datos.', icon: 'RefreshCw', folder: 'Ajax', sourceTopic: 4 },
  { id: 3, title: 'jQuery', description: 'Revisá los documentos de jQuery, efectos, AJAX, plugins y widgets.', icon: 'Code2', folder: 'JQuery', sourceTopic: 3 },
  { id: 4, title: 'TypeScript', description: 'Revisá los documentos disponibles sobre TypeScript.', icon: 'FileCode2', folder: 'Typescript', sourceTopic: 5 },
  { id: 5, title: 'Herramientas Frontend', description: 'Consulta el material de herramientas y entorno de desarrollo frontend.', icon: 'Wrench', folder: 'Herramientas Frontend', sourceTopic: 1 },
  { id: 6, title: 'Angular', description: 'Revisá los documentos disponibles sobre Angular.', icon: 'Layers3', folder: 'Angular', sourceTopic: 6 },
] as const;
export type Topic = typeof topics[number];
