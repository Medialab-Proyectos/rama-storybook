// Menú lateral que usa hoy la plataforma: módulos, íconos sólidos (viewBox 0 0 16 16) y submenú de Integridad operativa.
export interface LegacyNavModule {
  label: string;
  /** Trazo `d` del ícono, en un lienzo de 16 × 16. Sin valor, el módulo va sin ícono. */
  icon?: string;
}
export interface LegacyNavColumn {
  title: string;
  items: string[];
  /** Columna del submenú donde va la sección. */
  column?: 1 | 2;
}

export const LEGACY_MODULES: LegacyNavModule[] = [
  { label: 'Home', icon: 'M8 1.2 16 8.2h-2.1V15H9.8v-4.8H6.2V15H2.1V8.2H0z' },
  { label: 'Administrador', icon: 'M6.9.8h2.2l.4 1.9 1.3.5 1.6-1 1.5 1.5-1 1.6.5 1.3 1.9.4v2.2l-1.9.4-.5 1.3 1 1.6-1.5 1.5-1.6-1-1.3.5-.4 1.9H6.9l-.4-1.9-1.3-.5-1.6 1-1.5-1.5 1-1.6-.5-1.3-1.9-.4V7l1.9-.4.5-1.3-1-1.6 1.5-1.5 1.6 1 1.3-.5zM8 5.4a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0-5.2z' },
  { label: 'Gestión de Seguridad de la Información' },
  { label: 'Plan Anual de Adquisiciones' },
  { label: 'Indicadores', icon: 'M.5 10h3.2v5H.5zM6.2 5.6h3.2V15H6.2zM12 1.2h3.2V15H12z' },
  { label: 'BSC', icon: 'M2.6.6h2v1.6h1.5V.6h3.8v1.6h1.5V.6h2v3.2L12 5.4H4L2.6 3.8zM4.9 6.2h6.2l.5 4.6 1.6 1.7V15.4H2.8v-2.9l1.6-1.7z' },
  { label: 'OLAP', icon: 'M3.4 13.2a3.2 3.2 0 0 1-.5-6.3 3.4 3.4 0 0 1 3.4-2A4.6 4.6 0 0 1 14 7.6a2.9 2.9 0 0 1-.6 5.6z' },
  { label: 'Documentos', icon: 'M4.4.8h7.2A2.4 2.4 0 0 1 14 3.2v9.6a2.4 2.4 0 0 1-2.4 2.4H4.4A2.4 2.4 0 0 1 2 12.8V3.2A2.4 2.4 0 0 1 4.4.8zM3.9 3.4v1.1h8.2V3.4zM3.9 6v1.1h8.2V6zM3.9 8.6v1.1h8.2V8.6zM3.9 11.2v1.1h8.2v-1.1z' },
  { label: 'Mejoras', icon: 'M8.9.1a8 8 0 0 1 4.7 2.2l-1.2 1.3A6.2 6.2 0 0 0 8.9 1.9zM14.8 3.7A8 8 0 0 1 16 7.6l-1.8.2a6.200 6.200 0 0 0-.9-3zM15.9 9.4a8 8 0 0 1-2.3 4.300l-1.200-1.300a6.200 6.200 0 0 0 1.700-3.200zM12.200 14.800a8 8 0 0 1-4.600 1.200l.2-1.800a6.200 6.200 0 0 0 3.400-.9zM5.900 15.700A8 8 0 0 1 2.300 13.600l1.300-1.200a6.200 6.200 0 0 0 2.800 1.600zM1.200 12.200A8 8 0 0 1 0 8.500h1.800a6.200 6.200 0 0 0 .9 2.800zM.2 6.600A8 8 0 0 1 2 2.700l1.400 1.200A6.200 6.200 0 0 0 2 6.900zM3.400 1.500A8 8 0 0 1 7.100.1v1.800a6.200 6.200 0 0 0-2.700 1z' },
  { label: 'Revisiones por la Dirección', icon: 'M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0zM3.300 8.400l3.300 3.300 6.200-6.200-1.500-1.500-4.700 4.700-1.800-1.800z' },
  { label: 'Planes', icon: 'M1 1.800h5v1.800H1zM0 7.100h16v1.800H0zM6.500 12.400h7v1.800h-7z' },
  { label: 'Integridad operativa', icon: 'M8 .2a2.100 2.100 0 0 1 1.300 3.800l3.900 7.200a2.200 2.200 0 1 1-1.500 3.200H4.300a2.200 2.200 0 1 1-1.500-3.200L6.700 4A2.100 2.100 0 0 1 8 .2zM8 4.600 4.200 11.700c.2.3.4.6.4 1h6.800c0-.4.2-.7.4-1z' },
  { label: 'Gestión del riesgo', icon: 'M8 1.200c.5 0 .9.2 1.100.6l6.600 11.600c.4.8-.1 1.600-1 1.600H1.300c-.9 0-1.400-.8-1-1.600L6.900 1.800c.2-.4.6-.6 1.100-.6zM7 5.200l.3 4.800h1.400L9 5.200zM7.200 11.200v1.700h1.600v-1.700z' },
  { label: 'Reuniones', icon: 'M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0zM8 1.100a6.900 6.900 0 1 0 0 13.800A6.900 6.900 0 0 0 8 1.100zM8 2.300a5.700 5.700 0 1 1 0 11.400A5.700 5.700 0 0 1 8 2.300zM7.200 4.500v4.200l3.300 2 .7-1.200-2.600-1.500V4.500z' },
  { label: 'Eventos y Decisiones', icon: 'M.8 1.800h2V.6H5v1.200h6V.6h2.200v1.200h2v3.100H.8zM.8 5.900h14.400v9.500H.8z' },
  { label: 'Presentaciones', icon: 'M.4 1h15.200v1.200h-1.200V11h1.200v1.200H9v1.200l.9 1.600H6.100l.9-1.600v-1.200H.4V11h1.200V2.200H.4z' },
  { label: 'Encuestas', icon: 'M1.800.6h12.400v14.800H1.800zM3.500 2.400v2.200h1.800V2.400zM6.700 2.800v1.400h5.800V2.800zM3.500 6.900v2.200h1.800V6.900zM6.700 7.300v1.400h5.800V7.300zM3.500 11.400v2.200h1.800v-2.200zM6.700 11.800v1.400h5.800v-1.400z' },
  { label: 'Riesgos Pro', icon: 'M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0zM6.600 3l.5 6.800h1.800L9.400 3zM7 11v2h2v-2z' },
  { label: 'Analítico', icon: 'M7.200 1.200v7.300l5.700 4.600A7.300 7.300 0 1 1 7.200 1.200zM8.900.2a7.200 7.200 0 0 1 7 6.800l-4 1.200-3-2.600zM10 1.500v3.600l2.200 1.900 2.400-.7A6 6 0 0 0 10 1.500zM9.400 8.900l6.600-.8a7.300 7.300 0 0 1-2 4.600z' },
  { label: 'Alineacion', icon: 'M8 2l1.700 3.200H6.300zM5.700 6.300h4.600l1.100 2.200H4.600zM4 9.600h8l.9 1.900H3.100zM2.500 12.500h11L14.600 14.600H1.400z' },
  { label: 'Compromisos', icon: 'M1.500 2.200 3 4v10.300L.2 15.400zM4 4.200l4.700-.9V1.500l1.700-.3.300 1.800 1.300-1.300 2.300 1 .8 10.900-8.600 1.800-2.500-1z' },
  { label: 'Inhibiciones', icon: 'M4.600 2.200 8 5.600l-.7.700L4.600 3.600 1.400 6.800l3.200 3.200 1.100-1.100.7.700-1.800 1.800L0 6.800zM4.600 5.100l1.700 1.700-1.700 1.700-1.700-1.700zM11 4.200l4.800 4.700-4 4.100.400 2.600-1.800-1.200-.1-.8L6.200 8.900zM11 6.600 8.700 8.900l.8.800L11.800 7.400zM12.500 8.100l-2.300 2.300.8.800 2.300-2.300z' },
];

export const LEGACY_COLUMNS: LegacyNavColumn[] = [
  { title: 'Revo', column: 1, items: ['Puestos', 'Escenarios', 'Rondas', 'Equipos', 'Tareas', 'LOPC'] },
  { title: 'Activación', column: 1, items: ['Escenarios', 'Rondas', 'Corridas', 'Equipos', 'Tareas'] },
  { title: 'Reportes', column: 1, items: ['Cifras tareas', 'Cifras de tareas de estado', 'Estadísticas de equipos', 'Ncr-Incidentes', 'Rondas digitadas', 'Disponibilidad',
    'Tareas por sistema', 'Entrega de turno', 'Directrices', 'Lectura de directrices de turno', 'Comentarios del turno', 'Rondas configuradas',
    'Escenarios configurados', 'Resumen de operación', 'Multidimensionales', 'Malos actores', 'Gestión de tiempos', 'Cifras equipos', 'Violaciones por equipo y tarea', 'LOPC'] },
  { title: 'Atributos personalizados', column: 2, items: ['Rondas', 'Equipos', 'Tareas'] },
  { title: 'Ajustes', column: 2, items: ['Clases de equipos', 'Tipos de equipos', 'Clases de tareas', 'Categorías de tareas', 'Causas de violación', 'Estados de operatividad',
    'Corridas', 'Valores de estados', 'Turnos', 'Parámetros', 'Importar Xml Ronda', 'Tipos de fuga', 'Tipos de sustancias', 'Ubicación fuga'] },
];
