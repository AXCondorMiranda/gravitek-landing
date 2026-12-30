import type { ImageMetadata } from "astro";

const fotos = import.meta.glob<{ default: ImageMetadata }>("../assets/proyectos/*.jpeg", { eager: true });
const foto = (nombre: string) => {
  const f = fotos[`../assets/proyectos/${nombre}.jpeg`];
  if (!f) throw new Error(`Falta la foto ${nombre}`);
  return f.default;
};

export type TipoProyecto = "tijera" | "manlift" | "logistica";

export const TIPOS: Record<TipoProyecto, string> = {
  tijera: "Plataformas tijera",
  manlift: "Manlift",
  logistica: "Logística y entregas",
};

export interface Foto {
  imagen: ImageMetadata;
  titulo: string;
  lugar: string;
  tipo: TipoProyecto;
  destacada?: boolean;
  /** slug del equipo que aparece, para mostrarlo en su ficha */
  equipo?: string;
}

export const FOTOS: Foto[] = [
  { imagen: foto("2026-12_manlift-26m-haulotte-ha26px_totem-centro-comercial"), titulo: "Manlift de 26 m en tótem de centro comercial", lugar: "Lima", tipo: "manlift", destacada: true, equipo: "manlift-26m" },
  { imagen: foto("2026-12-23_manlift-26m-haulotte-ha26px_estructura-metalica-nocturno"), titulo: "Haulotte HA26PX en montaje nocturno de estructura metálica", lugar: "San Miguel, Lima", tipo: "manlift", equipo: "manlift-26m" },
  { imagen: foto("2026-12_manlift-26m-haulotte-ha26px_totem-publicitario-nocturno"), titulo: "Trabajo nocturno en tótem publicitario con manlift de 26 m", lugar: "Lima", tipo: "manlift", equipo: "manlift-26m" },
  { imagen: foto("2026-12-23_manlift-26m-haulotte-ha26px_vista-desde-altura"), titulo: "Operarios en canastilla de manlift de 26 m", lugar: "San Miguel, Lima", tipo: "manlift", equipo: "manlift-26m" },
  { imagen: foto("2026-12_manlift-26m-haulotte-ha26px_brazo-extendido"), titulo: "Brazo articulado Haulotte HA26PX extendido", lugar: "Lima", tipo: "manlift", equipo: "manlift-26m" },
  { imagen: foto("2026-08-16_brazo-telescopico_palacio-de-gobierno"), titulo: "Brazo telescópico en edificio patrimonial", lugar: "Centro Histórico de Lima", tipo: "manlift", destacada: true },
  { imagen: foto("2026-08-16_brazo-articulado_nocturno-local-comercial"), titulo: "Instalación nocturna en local comercial", lugar: "Lima", tipo: "manlift", destacada: true },
  { imagen: foto("2026-08-16_plataforma-tijera_centro-entretenimiento"), titulo: "Tijera en centro de entretenimiento", lugar: "Lima", tipo: "tijera", destacada: true },
  { imagen: foto("2026-06-24_brazo-articulado_obra-estructura-metalica"), titulo: "Montaje de estructura metálica", lugar: "Obra en Lima", tipo: "manlift", destacada: true },
  { imagen: foto("2026-08-16_plataformas-tijera_genie_nave-industrial"), titulo: "Tijeras Genie en nave industrial", lugar: "Lima", tipo: "tijera", destacada: true },
  { imagen: foto("2026-09-05_brazo-articulado_jlg_nave-industrial"), titulo: "Manlift JLG en nave industrial", lugar: "Lima", tipo: "manlift", destacada: true },
  { imagen: foto("2026-08-16_brazo-telescopico_palacio-de-gobierno-contrapicado"), titulo: "Trabajo en altura sobre fachada histórica", lugar: "Centro Histórico de Lima", tipo: "manlift" },
  { imagen: foto("2026-06-24_brazo-articulado_fachada-edificio"), titulo: "Manlift en fachada de edificio", lugar: "Lima", tipo: "manlift" },
  { imagen: foto("2026-06-24_brazo-articulado_via-publica-senalizada"), titulo: "Brazo articulado en vía pública señalizada", lugar: "Lima", tipo: "manlift" },
  { imagen: foto("2026-08-16_plataforma-tijera_techo-luminarias"), titulo: "Tijera bajo cobertura de luminarias", lugar: "Lima", tipo: "tijera" },
  { imagen: foto("2026-08-16_plataformas-tijera_skyjack_obra"), titulo: "Tijeras Skyjack Gravitek en obra", lugar: "Lima", tipo: "tijera" },
  { imagen: foto("2026-08-16_brazo-articulado_genie_exterior"), titulo: "Brazo articulado Genie", lugar: "Lima", tipo: "manlift" },
  { imagen: foto("2026-08-16_tijera-todo-terreno_40rts_operario"), titulo: "Tijera todo terreno con operario", lugar: "Lima", tipo: "tijera" },
  { imagen: foto("2026-08-16_plataforma-tijera_haulotte-compact8_patio"), titulo: "Haulotte Compact 8 lista para despacho", lugar: "Patio Gravitek", tipo: "logistica" },
  { imagen: foto("2026-09-04_brazo-articulado_genie_fachada-moderna"), titulo: "Genie en fachada moderna", lugar: "Lima", tipo: "manlift" },
  { imagen: foto("2026-12-03_plataformas-tijera_skyjack_tienda-retail"), titulo: "Tijeras Skyjack en tienda retail", lugar: "Lima", tipo: "tijera" },
  { imagen: foto("2026-12-03_tijera-todo-terreno_interior"), titulo: "Tijera todo terreno en interior", lugar: "Lima", tipo: "tijera" },
  { imagen: foto("2026-12-03_brazo-articulado_nocturno-letrero-publicitario"), titulo: "Mantenimiento nocturno de letrero publicitario", lugar: "Lima", tipo: "manlift" },
  { imagen: foto("2026-12-03_plataforma-tijera_jlg_interior-obra"), titulo: "Tijera JLG en interior de obra", lugar: "Lima", tipo: "tijera" },
  { imagen: foto("2026_obra-estructura-metalica_vista-general"), titulo: "Vista general de obra con estructura metálica", lugar: "Lima", tipo: "manlift" },
];

export interface Video {
  archivo: string;
  titulo: string;
  tipo: TipoProyecto;
  equipo?: string;
}

export const VIDEOS: Video[] = [
  { archivo: "2026-12_poda-altura_manlift-26m-canastilla", titulo: "Poda en altura con manlift de 26 m", tipo: "manlift", equipo: "manlift-26m" },
  { archivo: "2026-12_poda-arboles_manlift-26m-haulotte-ha26px", titulo: "Poda de árboles con Haulotte HA26PX", tipo: "manlift", equipo: "manlift-26m" },
  { archivo: "2026-12_manlift-26m-haulotte-ha26px_desplazamiento", titulo: "Haulotte HA26PX en desplazamiento", tipo: "manlift", equipo: "manlift-26m" },
  { archivo: "2026-12-05_brazo-haulotte-ha26px_tendido-electrico", titulo: "Haulotte HA26PX en tendido eléctrico", tipo: "manlift", equipo: "manlift-26m" },
  { archivo: "2026-12-04_vista-desde-canastilla_brazo-articulado", titulo: "Vista desde la canastilla", tipo: "manlift" },
  { archivo: "2026-12-03_tijera-todo-terreno_elevacion-almacen", titulo: "Elevación en almacén", tipo: "tijera" },
  { archivo: "2026-07-22_plataformas-tijera_trabajo-nave-industrial", titulo: "Trabajo en nave industrial", tipo: "tijera" },
  { archivo: "2026-12-04_tijera-jlg-3246es_planta-industrial", titulo: "JLG 3246ES en planta industrial", tipo: "tijera" },
  { archivo: "2026-12-03_entrega_tijeras-haulotte_promart", titulo: "Entrega de tijeras Haulotte", tipo: "logistica" },
  { archivo: "2026-12-03_carga_brazo-haulotte-ha26px_cama-baja", titulo: "Carga de HA26PX en cama baja", tipo: "logistica" },
  { archivo: "2026-12-05_carga-montacargas_tijera-jlg-3246es", titulo: "Carga con montacargas", tipo: "logistica" },
  { archivo: "2026-10-14_despacho-flota_camion-plataforma", titulo: "Despacho de flota", tipo: "logistica" },
  { archivo: "2026-07-13_traslado-nocturno_tijera-genie-gs5390", titulo: "Traslado nocturno Genie GS-5390RT", tipo: "logistica", equipo: "plataforma-tijera-18m" },
  { archivo: "2026-12-06_traslado-nocturno_tijeras-skyjack", titulo: "Traslado nocturno de tijeras Skyjack", tipo: "logistica" },
];
