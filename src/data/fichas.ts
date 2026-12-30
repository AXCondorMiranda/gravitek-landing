/**
 * Datos técnicos tomados de las fichas de los fabricantes (carpeta «Fichas tecnicas»).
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
  extension: number;
  peso: number;
  pendiente: number;
  energia: string;
}

export const FICHAS: Record<string, { modelos: FichaTecnica[]; faq: { p: string; r: string }[] }> = {
  "plataforma-tijera-8m": {
    modelos: [
      { modelo: "Skyjack SJIII 3219", trabajo: 7.62, plataforma: 5.79, carga: 249, personas: 2, ancho: 0.81, largo: 1.78, alto: 1.99, altoPlegado: 1.64, cesta: "1,63 × 0,66 m", extension: 0.91, peso: 1170, pendiente: 30, energia: "Eléctrica 24 V" },
      { modelo: "Haulotte Compact 8", trabajo: 8.2, plataforma: 6.2, carga: 350, cargaNota: "120 kg en exteriores", ancho: 0.81, largo: 2.49, alto: 2, altoPlegado: 1.13, cesta: "2,31 × 0,81 m", extension: 0.92, peso: 1655, pendiente: 23, energia: "Eléctrica 24 V" },
      { modelo: "Haulotte Optimum 8", trabajo: 7.8, plataforma: 5.8, carga: 230, cargaNota: "solo interiores", ancho: 0.76, largo: 1.9, alto: 2, cesta: "1,68 × 0,70 m", extension: 0.91, peso: 1370, pendiente: 25, energia: "Eléctrica 24 V" },
    ],
    faq: [
      { p: "¿Una tijera de 8 metros pasa por una puerta?", r: "Mide entre 0,76 y 0,81 m de ancho y unos 2 m de alto replegada, según el modelo. Pasa por una puerta de 90 cm con altura libre mayor a 2 m. Mide el vano antes de pedir el equipo." },
      { p: "¿Cuánto pesa una tijera de 8 metros?", r: "Entre 1170 y 1655 kg según el modelo, sin contar la carga. Verifica que el piso, la losa o el ascensor de carga lo soporten." },
      { p: "¿Cuánta carga soporta la plataforma?", r: "De 230 a 350 kg según el modelo. Ese total incluye personas, herramientas y materiales." },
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
    ],
    faq: [
      { p: "¿Hasta dónde llega una tijera de 12 metros?", r: "La JLG 3246ES tiene 11,68 m de altura de trabajo. El piso de la plataforma sube hasta 9,68 m y el resto es el alcance de la persona." },
      { p: "¿Qué espacio necesita para entrar?", r: "La JLG 3246ES mide 1,17 m de ancho y 2,50 m de largo. De alto tiene 2,39 m, o 2,01 m con las barandillas plegadas." },
      { p: "¿Cuánto pesa?", r: "La JLG 3246ES pesa 2905 kg sin carga. Confirma la resistencia del piso si vas a trabajar sobre losa o altillo." },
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
      { modelo: "Genie GS-5390RT", trabajo: 17.95, plataforma: 15.95, carga: 680, personas: 4, ancho: 2.29, largo: 4.88, alto: 3.15, altoPlegado: 2.47, cesta: "3,98 × 1,83 m", extension: 1.52, peso: 7639, pendiente: 40, energia: "Diésel 4×4" },
      { modelo: "Skyjack SJ9250RT", trabajo: 17.07, plataforma: 15.24, carga: 680, personas: 5, ancho: 2.34, largo: 4.47, alto: 3.17, altoPlegado: 2.29, cesta: "4,27 × 1,88 m", extension: 1.52, peso: 6895, pendiente: 30, energia: "Diésel 4×4" },
    ],
    faq: [
      { p: "¿Qué diferencia hay entre la Genie GS-5390RT y la Skyjack SJ9250RT?", r: "La Genie llega más alto (17,95 m frente a 17,07 m) y supera más pendiente. La Skyjack pesa menos y admite 5 personas en lugar de 4. Las dos soportan 680 kg en la plataforma." },
      { p: "¿Sirve para terreno irregular?", r: "Sí. Ambas tienen tracción 4×4 y estabilizadores para nivelarse antes de subir. El suelo debe ser firme: pesan entre 6,9 y 7,6 toneladas." },
      { p: "¿Se puede mover con la plataforma arriba?", r: "Hasta 9,14 m de altura de plataforma, en ambos modelos. Por encima de esa altura hay que bajar antes de desplazarse." },
    ],
  },
};
