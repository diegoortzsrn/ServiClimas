export interface Product {
  brand: string;
  logo: string;
  scale: string;
  tagline: string;
  specs: string[];
  popular: boolean;
  badge: string;
}

export interface Faq {
  q: string;
  a: string;
}

export const PRODUCTS: Product[] = [
  {
    brand: 'ComfortStar',
    logo: '/comforStar.webp',
    scale: 'scale-125',
    tagline: 'Rendimiento & Alta Eficiencia',
    specs: [
      'Tecnología Inverter de ahorro',
      'Compresor de alta durabilidad',
      'Operación ultra silenciosa',
      'Gas ecológico R410A / R32',
    ],
    popular: true,
    badge: 'Más Vendido',
  },
  {
    brand: 'Midea',
    logo: '/midea.webp',
    scale: 'scale-100',
    tagline: 'Líder Mundial en Climatización',
    specs: [
      'Ahorro energético inteligente',
      'Filtro de alta densidad anti-polvo',
      'Enfriamiento rápido Turbo mode',
      'Excelente respaldo de repuestos',
    ],
    popular: false,
    badge: 'Calidad Premium',
  },
  {
    brand: 'ADINA',
    logo: '/adina.webp',
    scale: 'scale-100',
    tagline: 'Excelente Relación Calidad-Precio',
    specs: [
      'Excelente rendimiento de enfriamiento',
      'Diseño moderno y compacto',
      'Control remoto inteligente',
      'Ideal para presupuestos optimizados',
    ],
    popular: false,
    badge: 'Económico',
  },
];

export const FAQS: Faq[] = [
  {
    q: '¿Qué marca me recomiendan comprar?',
    a: 'Las tres marcas que manejamos son excelentes: Midea y ComfortStar destacan por su alta eficiencia energética e innovación tecnológica, mientras que ADINA ofrece un rendimiento potente a un precio muy accesible.',
  },
  {
    q: '¿Cuánto tiempo tarda una instalación estándar?',
    a: 'La instalación promedio toma entre 2 y 3 horas por equipo. Dejamos el espacio limpio y realizamos pruebas de vacío y presión antes de entregar.',
  },
  {
    q: '¿Qué incluye la instalación básica?',
    a: 'Incluye montaje de consola interna y condensadora externa, hasta 3 metros de kit de tubería de cobre estándar, perforación básica de pared e interconexión eléctrica.',
  },
  {
    q: '¿Ofrecen garantía en los equipos e instalación?',
    a: 'Sí, ofrecemos garantía directa por nuestra mano de obra de instalación y respaldamos la garantía oficial de fábrica de ComfortStar, ADINA y Midea.',
  },
];
