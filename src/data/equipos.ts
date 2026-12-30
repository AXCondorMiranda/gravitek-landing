import type { ImageMetadata } from "astro";
import tijera8 from "../assets/equipos/skyjack-8m-pc.webp";
import tijera10 from "../assets/equipos/tijera-10m-desktop.webp";
import tijera12 from "../assets/equipos/jlg-12m-pc.webp";
import tijera14 from "../assets/equipos/tijera-14m-desktop.webp";
import tijera18 from "../assets/equipos/tijera-18m-pc.webp";
import manlift16 from "../assets/equipos/manlift-16m-desktop.webp";
import manlift18 from "../assets/equipos/manlift-18m-desktop.webp";
import manlift20 from "../assets/equipos/manlift-20m-desktop.webp";
import manlift26 from "../assets/equipos/manlift-26m-haulotte-ha26px.webp";
import venta8 from "../assets/equipos/tijera-8m-venta.webp";
import venta12 from "../assets/equipos/tijera-12m-venta.webp";

export type Categoria = "tijera" | "manlift";

export interface Equipo {
  slug: string;
  categoria: Categoria;
  nombre: string;
  altura: number;
  modelos: string;
  energia: string;
  uso: string;
  imagen: ImageMetadata;
  resumen: string;
  idealPara: string[];
  /** Precio de alquiler «desde», en soles por día. Sin valor: se muestra «a cotizar». */
  precioDesde?: number;
}

export const CATEGORIAS: Record<Categoria, { nombre: string; corto: string; descripcion: string }> = {
  tijera: {
    nombre: "Plataformas tijera",
    corto: "Tijera",
    descripcion:
      "Elevación vertical con plataforma amplia para varias personas y materiales. Ideales para naves, almacenes, retail e interiores.",
  },
  manlift: {
    nombre: "Manlift / brazo articulado",
    corto: "Manlift",
    descripcion:
      "Brazo articulado o telescópico con alcance horizontal para superar obstáculos. Ideales para fachadas, estructuras y exteriores.",
  },
};

export const EQUIPOS: Equipo[] = [
  {
    slug: "plataforma-tijera-8m",
    categoria: "tijera",
    nombre: "Plataforma tijera 8 m",
    altura: 8,
    modelos: "Skyjack SJIII 3219 / 3220 · Genie GS-1930 · Haulotte Compact 8 / Optimum 8",
    energia: "Eléctrica",
    uso: "Interiores",
    imagen: tijera8,
    resumen:
      "Compacta, silenciosa y sin emisiones. Pasa por puertas de 90 cm y trabaja sobre pisos terminados sin dañarlos.",
    idealPara: ["Retail y tiendas", "Instalaciones eléctricas", "Mantenimiento de luminarias", "Oficinas y centros comerciales"],
    precioDesde: 100,
  },
  {
    slug: "plataforma-tijera-10m",
    categoria: "tijera",
    nombre: "Plataforma tijera 10 m",
    altura: 10,
    modelos: "JLG 2630ES · Haulotte Compact 10N",
    energia: "Eléctrica",
    uso: "Interiores",
    imagen: tijera10,
    resumen:
      "El equilibrio entre altura y maniobrabilidad para trabajos interiores de media altura.",
    idealPara: ["Almacenes", "Instalación de ductos y HVAC", "Montaje de señalética", "Pintura interior"],
  },
  {
    slug: "plataforma-tijera-12m",
    categoria: "tijera",
    nombre: "Plataforma tijera 12 m",
    altura: 12,
    modelos: "JLG 3246ES · Genie GS-3246 · Haulotte H12SX",
    energia: "Eléctrica y diésel",
    uso: "Interior y exterior",
    imagen: tijera12,
    resumen:
      "Plataforma amplia para dos operarios con herramientas. Versión eléctrica para interiores y diésel para obra.",
    idealPara: ["Plantas industriales", "Naves y almacenes", "Estructuras metálicas", "Instalaciones contra incendio"],
  },
  {
    slug: "plataforma-tijera-14m",
    categoria: "tijera",
    nombre: "Plataforma tijera 14 m",
    altura: 14,
    modelos: "Haulotte Compact 14 · Genie GS-4047 · Zoomlion ZS1414DC",
    energia: "Eléctrica",
    uso: "Uso industrial",
    imagen: tijera14,
    resumen:
      "Gran altura de trabajo con la estabilidad de una tijera. Para techos altos de naves industriales.",
    idealPara: ["Naves industriales", "Coberturas y techos", "Racks de gran altura", "Centros de distribución"],
  },
  {
    slug: "plataforma-tijera-18m",
    categoria: "tijera",
    nombre: "Plataforma tijera 18 m",
    altura: 18,
    modelos: "Haulotte H18SX · Genie GS-5390RT · Skyjack SJ9250RT (17 m)",
    energia: "Diésel",
    uso: "Exteriores · todo terreno",
    imagen: tijera18,
    resumen:
      "Tijera todo terreno de gran capacidad. Neumáticos y tracción para trabajar sobre suelo de obra.",
    idealPara: ["Obras civiles", "Estructuras exteriores", "Montaje de coberturas", "Terrenos irregulares"],
  },
  {
    slug: "manlift-16m",
    categoria: "manlift",
    nombre: "Manlift 16 m",
    altura: 16,
    modelos: "JLG · Genie · Haulotte",
    energia: "Diésel y eléctrico",
    uso: "Alcance horizontal",
    imagen: manlift16,
    resumen:
      "Brazo articulado que sube y salva obstáculos para llegar a puntos de difícil acceso.",
    idealPara: ["Fachadas", "Letreros y publicidad", "Tendido eléctrico", "Estructuras con obstáculos"],
  },
  {
    slug: "manlift-18m",
    categoria: "manlift",
    nombre: "Manlift 18 m",
    altura: 18,
    modelos: "Haulotte HA18PX (17 m)",
    energia: "Diésel",
    uso: "Alcance horizontal",
    imagen: manlift18,
    resumen:
      "Más altura y alcance para fachadas y estructuras exteriores sobre terreno de obra.",
    idealPara: ["Fachadas de edificios", "Montaje de estructuras", "Mantenimiento exterior", "Obras viales"],
  },
  {
    slug: "manlift-20m",
    categoria: "manlift",
    nombre: "Manlift 20 m",
    altura: 20,
    modelos: "Haulotte · Genie · JLG",
    energia: "Diésel industrial",
    uso: "Fachadas y estructuras",
    imagen: manlift20,
    resumen:
      "Potencia diésel industrial para trabajos de gran altura con alcance lateral.",
    idealPara: ["Edificios", "Patrimonio y centros históricos", "Estructuras metálicas", "Iluminación exterior"],
  },
  {
    slug: "manlift-26m",
    categoria: "manlift",
    nombre: "Manlift 26 m",
    altura: 26,
    modelos: "Haulotte HA26PX · JLG 800AJ · Genie Z-80/60",
    energia: "Diésel",
    uso: "Gran alcance industrial",
    imagen: manlift26,
    resumen:
      "Nuestro equipo de mayor altura. Para proyectos industriales y de infraestructura de gran escala.",
    idealPara: ["Estructuras metálicas de gran altura", "Tótems y paneles publicitarios", "Tendido eléctrico", "Poda de árboles altos", "Infraestructura y proyectos industriales"],
  },
];

export interface EquipoVenta {
  nombre: string;
  marcas: string;
  modelos?: string;
  altura: number;
  energia: string;
  estado: string;
  imagen: ImageMetadata;
}

export const VENTA: EquipoVenta[] = [
  { nombre: "Plataforma tijera 8 m", marcas: "Skyjack / Genie", modelos: "SJIII 3219 / SJIII 3220 / GS-1930", altura: 8, energia: "Eléctrica", estado: "Operativo", imagen: venta8 },
  { nombre: "Plataforma tijera 12 m", marcas: "JLG / Genie / Haulotte", modelos: "3246ES / GS-3246 / H12SX", altura: 12, energia: "Eléctrica y diésel", estado: "Operativo", imagen: venta12 },
  { nombre: "Plataforma tijera 18 m", marcas: "Haulotte", modelos: "H18SX", altura: 18, energia: "Diésel", estado: "Ideal para exteriores", imagen: tijera18 },
  { nombre: "Manlift articulado 16 m", marcas: "JLG", altura: 16, energia: "Diésel", estado: "Excelente estado", imagen: manlift16 },
];

export const recomendar = (alturaTrabajo: number, obstaculos: boolean): Equipo | undefined => {
  const lista = EQUIPOS.filter((e) => (obstaculos ? e.categoria === "manlift" : true)).sort((a, b) => a.altura - b.altura);
  return lista.find((e) => e.altura >= alturaTrabajo) ?? lista.at(-1);
};
