export interface Product {
  id: string;
  name: string;
  brand: 'Winny' | 'Pequeñín' | 'Babysec';
  size: 'T0' | 'T1' | 'T2' | 'T4' | 'T5';
  units: number;
  price: number; // in COP
  image: string;
  weightGuide: string;
  line: string;
  description: string;
  badge?: string;
  inStock: boolean;
}

export const STAGES = [
  { id: 'ALL', label: 'Todos los tamaños', subtitle: 'Catálogo completo' },
  { id: 'T0', label: 'Talla 0', subtitle: 'Recién Nacido (<4.5 kg)' },
  { id: 'T1', label: 'Talla 1', subtitle: '4 a 7 kg' },
  { id: 'T2', label: 'Talla 2', subtitle: '6 a 9.5 kg' },
  { id: 'T4', label: 'Talla 4', subtitle: '9 a 13 kg' },
  { id: 'T5', label: 'Talla 5', subtitle: 'Más de 12 kg' },
] as const;

export const BRANDS = ['Todas', 'Winny', 'Pequeñín', 'Babysec'] as const;

export const PRODUCTS: Product[] = [
  {
    id: 'babysec-ultra-protect-t1-30u',
    name: 'Babysec Ultra Protect T1',
    brand: 'Babysec',
    size: 'T1',
    units: 30,
    price: 20000,
    image: new URL('../../assets/babysec-babysec-ultra-protect-t1-x-30u-size-1x30u-20.000.webp', import.meta.url).href,
    weightGuide: '4 a 7 kg',
    line: 'Ultra Protect',
    description: 'Protección duradera con barreras antiderrame y cintura elastizada para mayor comodidad.',
    badge: 'Ahorro',
    inStock: true,
  },
  {
    id: 'babysec-ultra-protect-t2-30u',
    name: 'Babysec Ultra Protect T2',
    brand: 'Babysec',
    size: 'T2',
    units: 30,
    price: 24000,
    image: new URL('../../assets/babysec-babysec-ultra-protect-t2-x-30u-size-2x30u-24.000.webp', import.meta.url).href,
    weightGuide: '6 a 9.5 kg',
    line: 'Ultra Protect',
    description: 'Doble núcleo absorbente con tecnología de secado rápido para la piel de tu bebé.',
    inStock: true,
  },
  {
    id: 'babysec-ultra-protect-t4-30u',
    name: 'Babysec Ultra Protect T4',
    brand: 'Babysec',
    size: 'T4',
    units: 30,
    price: 34000,
    image: new URL('../../assets/babysec-babysec-ultra-protect-t4-x-30u-size-4x30u-34.000.webp', import.meta.url).href,
    weightGuide: '9 a 13 kg',
    line: 'Ultra Protect',
    description: 'Ajuste anatómico flexible para gateo y primeros pasos sin rozaduras ni escapes.',
    inStock: true,
  },
  {
    id: 'babysec-ultra-protect-t5-30u',
    name: 'Babysec Ultra Protect T5',
    brand: 'Babysec',
    size: 'T5',
    units: 30,
    price: 38000,
    image: new URL('../../assets/babysec-babysec-ultra-protect-t5-x-30u-size-5x30u-38.000.webp', import.meta.url).href,
    weightGuide: '>12 kg',
    line: 'Ultra Protect',
    description: 'Máxima absorción nocturna y mayor libertad de movimiento para bebés grandes.',
    inStock: true,
  },
  {
    id: 'pequenin-dumbo-pack-t1-100u',
    name: 'Pequeñín Dumbo-Pack T1',
    brand: 'Pequeñín',
    size: 'T1',
    units: 100,
    price: 60000,
    image: new URL('../../assets/pequenin-dumbo-pack-t1-x-100u-size-1x100u-60.000.webp', import.meta.url).href,
    weightGuide: '4 a 7 kg',
    line: 'Dumbo-Pack',
    description: 'Mega paquete de 100 pañales con cubierta extrasuave y el mejor costo por unidad.',
    badge: 'Mejor Precio / U',
    inStock: true,
  },
  {
    id: 'pequenin-extra-proteccion-t1-50u',
    name: 'Pequeñín Extra Protección T1',
    brand: 'Pequeñín',
    size: 'T1',
    units: 50,
    price: 35000,
    image: new URL('../../assets/pequenin-pequenin-extra-proteccion-t1-x-50u-size-1x50u-35.000.webp', import.meta.url).href,
    weightGuide: '4 a 7 kg',
    line: 'Extra Protección',
    description: 'Con loción de aloe vera y canales de ventilación activa para evitar irritaciones.',
    inStock: true,
  },
  {
    id: 'pequenin-extra-proteccion-t2-50u',
    name: 'Pequeñín Extra Protección T2',
    brand: 'Pequeñín',
    size: 'T2',
    units: 50,
    price: 37000,
    image: new URL('../../assets/pequenin-pequenin-extra-proteccion-t2-x-50u-size-2x50u-37.000.webp', import.meta.url).href,
    weightGuide: '6 a 9.5 kg',
    line: 'Extra Protección',
    description: 'Barreras laterales elásticas de ajuste anatómico y absorción uniforme día y noche.',
    inStock: true,
  },
  {
    id: 'pequenin-new-baby-t0-50u',
    name: 'Pequeñín New Baby RN T0',
    brand: 'Pequeñín',
    size: 'T0',
    units: 50,
    price: 30000,
    image: new URL('../../assets/pequenin-pequenin-new-baby-t0-x-50u-size-0x50u-30.000.webp', import.meta.url).href,
    weightGuide: '<4.5 kg',
    line: 'New Baby',
    description: 'Corte especial para el cordón umbilical y suavidad de algodón para recién nacidos.',
    badge: 'Recién Nacido',
    inStock: true,
  },
  {
    id: 'winny-sensitive-t0-50u',
    name: 'Winny Sensitive RN T0',
    brand: 'Winny',
    size: 'T0',
    units: 50,
    price: 30000,
    image: new URL('../../assets/winny-winny-sensitive-t0-x-50u-size-0x50u-30.000.webp', import.meta.url).href,
    weightGuide: '<4.5 kg',
    line: 'Sensitive',
    description: 'Especial para la piel del recién nacido con protector umbilical e hipoalergénico.',
    badge: 'Piel Delicada',
    inStock: true,
  },
  {
    id: 'winny-sensitive-t1-30u',
    name: 'Winny Sensitive T1 (30u)',
    brand: 'Winny',
    size: 'T1',
    units: 30,
    price: 23000,
    image: new URL('../../assets/winny-winny-sensitive-t1-x-30u-size-1x30u-23.000.webp', import.meta.url).href,
    weightGuide: '4 a 7 kg',
    line: 'Sensitive',
    description: 'Indicador de humedad inteligente y loción humectante que cuida su piel sensible.',
    inStock: true,
  },
  {
    id: 'winny-sensitive-t1-50u',
    name: 'Winny Sensitive T1 (50u)',
    brand: 'Winny',
    size: 'T1',
    units: 50,
    price: 42000,
    image: new URL('../../assets/winny-winny-sensitive-t1-x-50u-size-1x50u-42.000.webp', import.meta.url).href,
    weightGuide: '4 a 7 kg',
    line: 'Sensitive',
    description: 'Fórmula enriquecida con avena y aloe vera para máxima protección de la piel.',
    badge: 'Popular',
    inStock: true,
  },
  {
    id: 'winny-ultratrim-sec-t1-16u',
    name: 'Winny Ultratrim Sec T1 (16u)',
    brand: 'Winny',
    size: 'T1',
    units: 16,
    price: 13000,
    image: new URL('../../assets/winny-winny-ultratrim-sec-t1-x-16u-size-1x16u-13.000.webp', import.meta.url).href,
    weightGuide: '4 a 7 kg',
    line: 'Ultratrim Sec',
    description: 'Empaque práctico para la pañalera o viajes con cinta elástica reposicionable.',
    badge: 'Para Pañalera',
    inStock: true,
  },
  {
    id: 'winny-ultratrim-sec-t2-30u',
    name: 'Winny Ultratrim Sec T2 (30u)',
    brand: 'Winny',
    size: 'T2',
    units: 30,
    price: 24000,
    image: new URL('../../assets/winny-winny-ultratrim-sec-t2-x-30u-size-2x30u-24.000.webp', import.meta.url).href,
    weightGuide: '6 a 9.5 kg',
    line: 'Ultratrim Sec',
    description: 'Ajuste perfecto en piernas con absorción concentrada para mantenerlo seco y feliz.',
    inStock: true,
  },
  {
    id: 'winny-ultratrim-sec-t2-50u',
    name: 'Winny Ultratrim Sec T2 (50u)',
    brand: 'Winny',
    size: 'T2',
    units: 50,
    price: 39000,
    image: new URL('../../assets/winny-winny-ultratrim-sec-t2-x-50u-size-2x50u-39.000.webp', import.meta.url).href,
    weightGuide: '6 a 9.5 kg',
    line: 'Ultratrim Sec',
    description: 'Gel superabsorbente de rápida acción que aguanta hasta 12 horas de descanso.',
    inStock: true,
  },
];

export const CATEGORIES = [
  { id: 'diapers', name: 'Pañales', icon: 'Sparkles', active: true, count: 14 },
  { id: 'clothes', name: 'Ropa de Bebé', icon: 'Shirt', active: false, count: 0, tag: 'Próximamente' },
  { id: 'care', name: 'Aseo & Cuidado', icon: 'Heart', active: false, count: 0, tag: 'Próximamente' },
  { id: 'essentials', name: 'Esenciales', icon: 'Gift', active: false, count: 0, tag: 'Próximamente' },
];

// O(1) index map for product lookup (js-index-maps, js-set-map-lookups)
export const PRODUCT_MAP = new Map<string, Product>(
  PRODUCTS.map((product) => [product.id, product])
);

