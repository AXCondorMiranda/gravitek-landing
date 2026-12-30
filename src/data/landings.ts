import type { ImageMetadata } from "astro";
import type { Categoria } from "./equipos";
import heroManlift from "../assets/proyectos/2026-12_manlift-26m-haulotte-ha26px_totem-publicitario-nocturno.jpeg";
import heroTijera from "../assets/proyectos/2026-08-16_plataformas-tijera_genie_nave-industrial.jpeg";

/** Páginas de alquiler por tipo de equipo. Una por búsqueda, con contenido propio. */
export interface Landing {
  slug: string;
  categoria: Categoria;
  miga: string;
  titulo: string;
  h1: string;
  descripcion: string;
  lead: string;
  hero: ImageMetadata;
  intro: { titulo: string; parrafos: string[] };
  elegir: { t: string; d: string }[];
  usos: { t: string; d: string }[];
  cotizar: string[];
  faq: { p: string; r: string }[];
  otra: { slug: string; texto: string; enlace: string };
}

export const LANDINGS: Landing[] = [
  {
    slug: "alquiler-de-manlift-en-lima",
    categoria: "manlift",
    miga: "Manlift",
    titulo: "Alquiler de Manlift en Lima: 16, 18, 20 y 26 m",
    h1: "Alquiler de <em>manlift</em> en Lima",
    descripcion:
      "Alquiler de manlift articulado y telescópico de 16 a 26 m en Lima y Callao. Haulotte, JLG y Genie desde 1 día, con transporte a obra y soporte técnico.",
    lead: "Brazos articulados y telescópicos de 16 a 26 metros para llegar a donde una tijera no puede. Desde 1 día, con transporte a tu obra.",
    hero: heroManlift,
    intro: {
      titulo: "¿Qué es un manlift y cuándo conviene?",
      parrafos: [
        "Un manlift es una plataforma elevadora con brazo: además de subir, avanza en horizontal. Eso permite pasar por encima de techos, tuberías o cercos y trabajar en un punto al que no se puede llegar desde abajo.",
        "Conviene cuando el equipo no puede ubicarse justo debajo del trabajo, cuando hay obstáculos en el camino o cuando la altura supera los 18 metros. Si el trabajo está en línea recta hacia arriba y el piso es parejo, una plataforma tijera suele ser más práctica.",
      ],
    },
    elegir: [
      { t: "Altura de trabajo", d: "Mide hasta el punto donde trabajarán las manos, no hasta el piso de la canastilla. Entre ambos suele haber unos 2 metros." },
      { t: "Alcance horizontal", d: "Calcula cuántos metros separan el lugar donde puede estacionarse el equipo del punto de trabajo. Llegan de 10,6 m en la Haulotte HA18PX a 18,29 m en la Genie Z-80/60." },
      { t: "Articulado o telescópico", d: "El articulado se dobla para esquivar obstáculos. El telescópico se extiende en línea recta y da más alcance en espacios abiertos." },
      { t: "Diésel o eléctrico", d: "Diésel para exteriores y terreno de obra. Eléctrico para interiores o zonas donde no se admiten humos ni ruido." },
    ],
    usos: [
      { t: "Paneles y tótems publicitarios", d: "Instalación, cambio de lonas y mantenimiento de letreros, también en horario nocturno." },
      { t: "Estructuras metálicas", d: "Montaje, soldadura y ajuste de estructuras en obras y naves industriales." },
      { t: "Tendido eléctrico e iluminación", d: "Acceso a postes, luminarias y redes exteriores." },
      { t: "Edificios y patrimonio", d: "Trabajos exteriores en edificios donde no conviene armar andamios." },
      { t: "Poda de árboles altos", d: "Acceso a la copa sin trepar y con el equipo ubicado fuera de la zona de caída." },
      { t: "Mantenimiento industrial", d: "Tuberías, ductos y equipos ubicados sobre otras instalaciones." },
    ],
    cotizar: ["Altura del punto de trabajo", "Distancia horizontal y obstáculos", "Distrito o ciudad de la obra", "Tipo de terreno, interior o exterior", "Fecha de inicio y cantidad de días", "Si necesitas operador"],
    faq: [
      { p: "¿Cuánto cuesta alquilar un manlift en Lima?", r: "Depende de la altura del equipo, los días de alquiler, el lugar de entrega y si necesitas operador. Por semana o por mes la tarifa es preferencial. Escríbenos por WhatsApp con esos datos y te enviamos la cotización." },
      { p: "¿Qué alturas de manlift tienen?", r: "Tenemos manlift de 16, 18, 20 y 26 metros de altura de trabajo, de marcas como Haulotte, JLG y Genie." },
      { p: "¿Pueden enviar el equipo con operador?", r: "Sí, podemos brindar operador. Indícalo al pedir la cotización para incluirlo." },
      { p: "¿Cuál es el tiempo mínimo de alquiler?", r: "Un día. También alquilamos por semana o por mes con tarifa preferencial." },
      { p: "¿Llevan el manlift hasta la obra?", r: "Sí. Coordinamos la entrega y el retiro en Lima, Callao y provincia, según disponibilidad." },
      { p: "¿Es lo mismo manlift que plataforma elevadora?", r: "El manlift es un tipo de plataforma elevadora: la que tiene brazo. La plataforma tijera es otro tipo, que solo sube en vertical." },
    ],
    otra: { slug: "alquiler-de-plataformas-tijera-en-lima", texto: "¿Trabajas en vertical y sobre piso parejo?", enlace: "Ver plataformas tijera" },
  },
  {
    slug: "alquiler-de-plataformas-tijera-en-lima",
    categoria: "tijera",
    miga: "Plataformas tijera",
    titulo: "Alquiler de Plataformas Tijera en Lima: 8 a 18 m",
    h1: "Alquiler de <em>plataformas tijera</em> en Lima",
    descripcion:
      "Alquiler de elevadores tipo tijera de 8 a 18 m en Lima y Callao. Tijera de 8 m desde S/ 100 por día. Skyjack, Genie, JLG y Haulotte. Con operador opcional.",
    lead: "Elevadores tipo tijera de 8 a 18 metros, eléctricos y diésel. Espacio para trabajar con herramientas y materiales. Desde 1 día.",
    hero: heroTijera,
    intro: {
      titulo: "¿Qué es una plataforma tijera y cuándo conviene?",
      parrafos: [
        "La plataforma tijera, también llamada elevador tipo tijera o tijeral, sube en línea recta sobre un mecanismo cruzado. Su canastilla es más amplia que la de un manlift, así que caben materiales y herramientas.",
        "Es la opción práctica cuando puedes ubicar el equipo justo debajo del trabajo: almacenes, tiendas, naves y techos. Si hay obstáculos o necesitas avanzar en horizontal, te conviene un manlift.",
      ],
    },
    elegir: [
      { t: "Altura de trabajo", d: "Mide hasta donde llegarán las manos. El piso de la canastilla queda unos 2 metros por debajo de esa altura." },
      { t: "Piso y terreno", d: "Las eléctricas necesitan piso firme y nivelado. Para terreno de obra o irregular, elige una diésel todo terreno." },
      { t: "Ancho de paso", d: "Mide puertas, pasillos y ascensores de carga. Las tijeras de 8 metros son las más compactas: miden entre 0,76 y 0,84 m de ancho." },
      { t: "Peso sobre el piso", d: "En altillos, sótanos o losas, consulta antes cuánto peso admite el piso. Una tijera de 8 metros pesa desde 1170 kg y una de 18 metros supera las 6 toneladas." },
    ],
    usos: [
      { t: "Tiendas y centros comerciales", d: "Implementación, señalética y luminarias, incluso fuera del horario de atención." },
      { t: "Almacenes y racks", d: "Montaje de racks, instalaciones y mantenimiento a gran altura." },
      { t: "Naves industriales", d: "Coberturas, estructuras y techos altos." },
      { t: "Instalaciones eléctricas", d: "Bandejas, cableado y tableros con herramientas a la mano." },
      { t: "Redes contra incendio y HVAC", d: "Tuberías, rociadores y ductos de aire acondicionado." },
      { t: "Obras civiles", d: "Tijeras diésel todo terreno para trabajar sobre suelo de obra." },
    ],
    cotizar: ["Altura del punto de trabajo", "Interior o exterior y tipo de piso", "Ancho de puertas o pasillos", "Distrito o ciudad de la obra", "Fecha de inicio y cantidad de días", "Si necesitas operador"],
    faq: [
      { p: "¿Cuánto cuesta alquilar una plataforma tijera en Lima?", r: "La tijera de 8 metros se alquila desde S/ 100 por día. El precio final depende de la altura y los días de alquiler; el transporte, de la cantidad de días y del lugar de entrega. En la cotización te detallamos el IGV y el transporte." },
      { p: "¿Qué alturas de tijera tienen?", r: "Tenemos plataformas tijera de 8, 10, 12, 14 y 18 metros de altura de trabajo, de marcas como Skyjack, Genie, JLG, Haulotte y Zoomlion." },
      { p: "¿Tijera eléctrica o diésel?", r: "Eléctrica para interiores: es silenciosa y no emite humos. Diésel para exteriores y terreno de obra." },
      { p: "¿Una tijera eléctrica daña el piso?", r: "Nuestras tijeras compactas trabajan sobre pisos terminados sin dañarlos. Lo que sí hay que revisar es que el piso soporte el peso del equipo." },
      { p: "¿Pueden enviar el equipo con operador?", r: "Sí, podemos brindar operador. Indícalo al pedir la cotización para incluirlo." },
      { p: "¿Cuál es el tiempo mínimo de alquiler?", r: "Un día. También alquilamos por semana o por mes con tarifa preferencial." },
    ],
    otra: { slug: "alquiler-de-manlift-en-lima", texto: "¿Hay obstáculos o necesitas alcance horizontal?", enlace: "Ver manlift" },
  },
];

export const landingDe = (c: Categoria) => LANDINGS.find((l) => l.categoria === c)!;
