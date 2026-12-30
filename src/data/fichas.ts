/**
 * Datos técnicos tomados de las fichas de los fabricantes.
 * Tijeras: carpeta «Fichas tecnicas». Manlift, fichas públicas: Haulotte HA18PX (02/2012),
 * Haulotte HA26PX (01/2002), JLG 800AJ (R0421) y Genie Z-80/60 (05/23).
 * La de JLG solo da la altura de plataforma: la de trabajo es esa altura + 2 m.
 * Clave: slug del equipo. Un equipo sin ficha simplemente no muestra la sección.
 * Medidas en metros y pesos en kilos.
 */
export interface FichaTecnica {
  modelo: string;
  trabajo: number;
  plataforma: number;
  carga: number;
  cargaNota?: string;
  personas?: number;
  ancho: number;
  largo: number;
  /** Altura replegada, con barandillas arriba y plegadas */
  alto: number;
  altoPlegado?: number;
  cesta: string;
  /** Solo tijeras: extensión deslizable */
  extension?: number;
  /** Solo manlift: alcance horizontal y altura libre para pasar sobre obstáculos */
  alcance?: number;
  articulacion?: number;
  peso: number;
  pendiente: number;
  pendienteNota?: string;
  energia: string;
}

export const FICHAS: Record<string, { modelos: FichaTecnica[]; faq: { p: string; r: string }[] }> = {
  "plataforma-tijera-8m": {
    modelos: [
      { modelo: "Skyjack SJIII 3219", trabajo: 7.62, plataforma: 5.79, carga: 249, personas: 2, ancho: 0.81, largo: 1.78, alto: 1.99, altoPlegado: 1.64, cesta: "1,63 × 0,66 m", extension: 0.91, peso: 1170, pendiente: 30, energia: "Eléctrica 24 V" },
      { modelo: "Skyjack SJIII 3220", trabajo: 8.1, plataforma: 6.1, carga: 408, cargaNota: "solo interiores", personas: 2, ancho: 0.84, largo: 2.32, alto: 1.97, altoPlegado: 1.73, cesta: "2,13 × 0,71 m", extension: 0.91, peso: 1594, pendiente: 30, energia: "Eléctrica 24 V" },
      { modelo: "Haulotte Compact 8", trabajo: 8.2, plataforma: 6.2, carga: 350, cargaNota: "120 kg en exteriores", ancho: 0.81, largo: 2.49, alto: 2, altoPlegado: 1.13, cesta: "2,31 × 0,81 m", extension: 0.92, peso: 1655, pendiente: 23, energia: "Eléctrica 24 V" },
      { modelo: "Haulotte Optimum 8", trabajo: 7.8, plataforma: 5.8, carga: 230, cargaNota: "solo interiores", ancho: 0.76, largo: 1.9, alto: 2, cesta: "1,68 × 0,70 m", extension: 0.91, peso: 1370, pendiente: 25, energia: "Eléctrica 24 V" },
    ],
    faq: [
      { p: "¿Una tijera de 8 metros pasa por una puerta?", r: "Mide entre 0,76 y 0,84 m de ancho y unos 2 m de alto replegada, según el modelo. Pasa por una puerta de 90 cm con altura libre mayor a 2 m. Mide el vano antes de pedir el equipo." },
      { p: "¿Cuánto pesa una tijera de 8 metros?", r: "Entre 1170 y 1655 kg según el modelo, sin contar la carga. Verifica que el piso, la losa o el ascensor de carga lo soporten." },
      { p: "¿Cuánta carga soporta la plataforma?", r: "De 230 a 408 kg según el modelo. Ese total incluye personas, herramientas y materiales." },
    ],
  },
  "plataforma-tijera-10m": {
    modelos: [
      { modelo: "Haulotte Compact 10N", trabajo: 10, plataforma: 8, carga: 230, cargaNota: "solo interiores", ancho: 0.81, largo: 2.49, alto: 2.18, altoPlegado: 1.32, cesta: "2,31 × 0,81 m", extension: 0.92, peso: 2190, pendiente: 23, energia: "Eléctrica 24 V" },
    ],
    faq: [
      { p: "¿La tijera de 10 metros entra por pasillos angostos?", r: "La Haulotte Compact 10N mide 0,81 m de ancho. De alto tiene 2,18 m, y baja a 1,32 m con las barandillas plegadas para pasar por puertas bajas." },
      { p: "¿Se puede usar en exteriores?", r: "La Haulotte Compact 10N está indicada solo para interiores. Para trabajar al aire libre te recomendamos otro modelo según la altura y el terreno." },
      { p: "¿Cuánta carga soporta?", r: "La Haulotte Compact 10N soporta 230 kg, incluidas las personas, las herramientas y los materiales." },
    ],
  },
  "plataforma-tijera-12m": {
    modelos: [
      { modelo: "JLG 3246ES", trabajo: 11.68, plataforma: 9.68, carga: 320, cargaNota: "en interiores", personas: 2, ancho: 1.17, largo: 2.5, alto: 2.39, altoPlegado: 2.01, cesta: "2,50 × 1,12 m", extension: 1.27, peso: 2905, pendiente: 25, energia: "Eléctrica 24 V" },
      { modelo: "Haulotte H12SX", trabajo: 12, plataforma: 10, carga: 700, ancho: 2.25, largo: 4.18, alto: 2.57, cesta: "3,91 × 1,89 m", extension: 1, peso: 5640, pendiente: 40, energia: "Diésel 4×4" },
    ],
    faq: [
      { p: "¿Tijera de 12 metros eléctrica o diésel?", r: "La eléctrica JLG 3246ES es para interiores: mide 1,17 m de ancho y no emite humos. La diésel Haulotte H12SX es para obra: tiene tracción 4×4, soporta 700 kg y su plataforma es más grande." },
      { p: "¿Hasta dónde llega una tijera de 12 metros?", r: "La JLG 3246ES tiene 11,68 m de altura de trabajo y la Haulotte H12SX, 12 m. El piso de la plataforma queda unos 2 m más abajo; el resto es el alcance de la persona." },
      { p: "¿Qué espacio necesita para entrar?", r: "La JLG 3246ES mide 1,17 m de ancho y 2,50 m de largo. De alto tiene 2,39 m, o 2,01 m con las barandillas plegadas." },
      { p: "¿Cuánto pesa?", r: "La JLG 3246ES pesa 2905 kg y la Haulotte H12SX, 5640 kg, sin contar la carga. Confirma la resistencia del piso si vas a trabajar sobre losa o altillo." },
    ],
  },
  "plataforma-tijera-14m": {
    modelos: [
      { modelo: "Haulotte Compact 14", trabajo: 13.8, plataforma: 11.8, carga: 350, personas: 3, ancho: 1.2, largo: 2.45, alto: 2.5, altoPlegado: 2.08, cesta: "2,30 × 1,20 m", extension: 0.92, peso: 3170, pendiente: 23, energia: "Eléctrica 24 V" },
    ],
    faq: [
      { p: "¿Hasta dónde llega una tijera de 14 metros?", r: "La Haulotte Compact 14 tiene 13,8 m de altura de trabajo, con el piso de la plataforma a 11,8 m." },
      { p: "¿Entra entre racks de almacén?", r: "La Haulotte Compact 14 mide 1,20 m de ancho y 2,45 m de largo. Mide el pasillo y deja espacio libre para maniobrar: su radio de giro exterior es de 2,38 m." },
      { p: "¿Cuántas personas pueden subir?", r: "En la Haulotte Compact 14, hasta 3 personas sin superar los 350 kg en total, con herramientas y materiales incluidos." },
    ],
  },
  "plataforma-tijera-18m": {
    modelos: [
      { modelo: "Haulotte H18SX", trabajo: 18, plataforma: 16, carga: 500, ancho: 2.25, largo: 4.18, alto: 2.97, cesta: "4,00 × 1,89 m", extension: 1, peso: 7300, pendiente: 40, energia: "Diésel 4×4" },
      { modelo: "Genie GS-5390RT", trabajo: 17.95, plataforma: 15.95, carga: 680, personas: 4, ancho: 2.29, largo: 4.88, alto: 3.15, altoPlegado: 2.47, cesta: "3,98 × 1,83 m", extension: 1.52, peso: 7639, pendiente: 40, energia: "Diésel 4×4" },
      { modelo: "Skyjack SJ9250RT", trabajo: 17.07, plataforma: 15.24, carga: 680, personas: 5, ancho: 2.34, largo: 4.47, alto: 3.17, altoPlegado: 2.29, cesta: "4,27 × 1,88 m", extension: 1.52, peso: 6895, pendiente: 30, energia: "Diésel 4×4" },
    ],
    faq: [
      { p: "¿Qué diferencia hay entre los tres modelos?", r: "La Haulotte H18SX es la que llega más alto, 18 m, y soporta 500 kg. La Genie GS-5390RT llega a 17,95 m y la Skyjack SJ9250RT a 17,07 m; las dos soportan 680 kg. La Skyjack es la más ligera y admite hasta 5 personas." },
      { p: "¿Sirve para terreno irregular?", r: "Sí. Los tres modelos tienen tracción 4×4 y estabilizadores para nivelarse antes de subir. El suelo debe ser firme: pesan entre 6,9 y 7,6 toneladas." },
      { p: "¿Se puede mover con la plataforma arriba?", r: "Hasta 10 m de altura de plataforma en la Haulotte H18SX y 9,14 m en la Genie y la Skyjack. Por encima de esa altura hay que bajar antes de desplazarse." },
    ],
  },
  "manlift-18m": {
    modelos: [
      { modelo: "Haulotte HA18PX", trabajo: 17.3, plataforma: 15.3, alcance: 10.6, articulacion: 6.6, carga: 230, ancho: 2.3, largo: 7.6, alto: 2.3, cesta: "1,80 × 0,80 m", peso: 8050, pendiente: 50, energia: "Diésel 4×4" },
    ],
    faq: [
      { p: "¿Cuánto alcance horizontal tiene?", r: "La Haulotte HA18PX alcanza 10,6 m en horizontal y pasa sobre obstáculos de hasta 6,6 m de alto. El alcance cambia según la altura: a la altura máxima es menor." },
      { p: "¿Hasta qué altura se puede trabajar?", r: "La Haulotte HA18PX tiene 17,3 m de altura de trabajo, con el piso de la canastilla a 15,3 m. Si necesitas llegar más arriba, te conviene un manlift de 20 o 26 metros." },
      { p: "¿Qué espacio necesita el equipo?", r: "Mide 2,30 m de ancho, 7,60 m de largo y 2,30 m de alto replegado. Pesa 8050 kg, así que el acceso y el suelo deben soportar ese peso." },
    ],
  },
  "manlift-26m": {
    modelos: [
      { modelo: "Haulotte HA26PX", trabajo: 26, plataforma: 24, alcance: 14.6, articulacion: 6.8, carga: 230, ancho: 2.35, largo: 11.9, alto: 2.67, cesta: "1,80 × 0,80 m", peso: 14150, pendiente: 40, energia: "Diésel 4×4" },
      { modelo: "JLG 800AJ", trabajo: 26.38, plataforma: 24.38, alcance: 15.8, articulacion: 9.78, carga: 227, ancho: 2.44, largo: 11.13, alto: 3, cesta: "2,44 × 0,91 m", peso: 15757, pendiente: 45, pendienteNota: "con tracción 4×4", energia: "Diésel" },
      { modelo: "Genie Z-80/60", trabajo: 25.77, plataforma: 23.77, alcance: 18.29, articulacion: 8.83, carga: 227, ancho: 2.49, largo: 11.27, alto: 3, cesta: "2,44 × 0,91 m", peso: 17010, pendiente: 30, energia: "Diésel" },
    ],
    faq: [
      { p: "¿Cuánto alcance horizontal tiene un manlift de 26 metros?", r: "Entre 14,6 y 18,29 m según el modelo: 14,6 m la Haulotte HA26PX, 15,8 m la JLG 800AJ y 18,29 m la Genie Z-80/60. El alcance cambia según la altura a la que trabajes." },
      { p: "¿Cuánta carga soporta la canastilla?", r: "Unos 230 kg en los tres modelos, incluidas las personas, las herramientas y los materiales." },
      { p: "¿Qué acceso necesita el equipo?", r: "Mide unos 2,50 m de ancho y hasta 12 m de largo replegado, y pesa entre 14 y 17 toneladas. Llega en cama baja: indícanos el ancho de la calle y si hay cables o portones en la entrada." },
      { p: "¿Puede pasar por encima de un techo o un cerco?", r: "Sí, el brazo articulado sube primero y luego avanza. La altura libre para pasar sobre un obstáculo va de 6,8 m en la Haulotte HA26PX a 9,78 m en la JLG 800AJ." },
    ],
  },
};
