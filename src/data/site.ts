export const SITE = {
  nombre: "Gravitek Rentals",
  marca: "GRAVITEK",
  url: "https://www.gravitek-rentals.com",
  telefono: "923 428 761",
  telefonoIntl: "+51923428761",
  whatsapp: "51923428761",
  email: "ventas@gravitek.pe",
  direccion: "Las Lomas de Oquendo Mz. B Lote 28",
  distrito: "Callao",
  mapa: "https://www.google.com/maps/search/?api=1&query=Las+Lomas+de+Oquendo+Mz+B+Lote+28+Callao",
  horario: "Lun a vie 8:00–18:00 · Sáb 8:00–13:00",
  descripcion:
    "Alquiler, venta y mantenimiento de plataformas tijera y manlift en Lima y provincia. Entrega inmediata en obra, equipos certificados y soporte 24/7.",
  googleAds: "AW-18069523321",
  conversion: "AW-18069523321/KPrLCLyXr50cEPmWnKhD",
};

export const wa = (texto?: string) =>
  `https://wa.me/${SITE.whatsapp}${texto ? `?text=${encodeURIComponent(texto)}` : ""}`;

export const NAV = [
  { href: "/alquiler/", label: "Alquiler" },
  { href: "/venta/", label: "Venta" },
  { href: "/mantenimiento/", label: "Mantenimiento" },
  { href: "/proyectos/", label: "Proyectos" },
  { href: "/contacto/", label: "Contacto" },
];

export const TESTIMONIOS = [
  {
    texto:
      "Excelente servicio y entrega puntual. La coordinación fue rápida y el equipo llegó en perfectas condiciones.",
    cliente: "Constructora Lima Sur",
    proyecto: "Proyecto Industrial – Lima",
  },
  {
    texto:
      "El mantenimiento fue rápido y profesional. El soporte técnico resolvió el problema en el mismo día.",
    cliente: "Consorcio Norte",
    proyecto: "Proyecto Comercial – Provincia",
  },
];

export const FAQ = [
  {
    p: "¿Qué incluye el alquiler?",
    r: "Incluye equipo operativo, mantenimiento preventivo, asistencia técnica y asesoría durante el servicio.",
  },
  {
    p: "¿Entregan en provincia?",
    r: "Sí, realizamos envíos coordinados a nivel nacional según disponibilidad y tipo de proyecto.",
  },
  {
    p: "¿Qué documentos entregan?",
    r: "Entregamos documentación técnica, certificaciones vigentes y checklist de seguridad del equipo.",
  },
  {
    p: "¿Tiempo mínimo de alquiler?",
    r: "El tiempo mínimo es de 1 día. También ofrecemos tarifas preferenciales por alquiler semanal o mensual.",
  },
  {
    p: "¿Cómo sé qué altura necesito?",
    r: "Usa nuestra calculadora de altura o escríbenos por WhatsApp con la altura del punto de trabajo y el tipo de terreno: te recomendamos el equipo exacto.",
  },
  {
    p: "¿También venden equipos?",
    r: "Sí. Tenemos plataformas tijera y manlift en venta, revisadas y operativas. Consulta disponibilidad y precio por WhatsApp.",
  },
];
