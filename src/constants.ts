import { Dish, Category } from './types';

export const INITIAL_DISHES: Dish[] = [
  {
    id: '1',
    name: 'Carpaccio de Pulpo',
    price: 14900,
    description: 'Láminas finas de pulpo gallego con aceite de pimentón de la Vera, sal Maldon y brotes orgánicos.',
    category: 'Entrantes',
    imageUrl: 'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?auto=format&fit=crop&q=80&w=800',
    isSoldOut: false,
    isRecommended: true,
    isBestSeller: true,
  },
  {
    id: '2',
    name: 'Risotto de Setas Silvestres',
    price: 12500,
    description: 'Arroz carnaroli con variedad de setas de temporada, trufa negra y lascas de parmesano de 24 meses.',
    category: 'Principales',
    imageUrl: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&q=80&w=800',
    isSoldOut: false,
    isRecommended: false,
    isBestSeller: true,
  },
  {
    id: '3',
    name: 'Tataki de Atún Rojo',
    price: 16900,
    description: 'Atún rojo sellado al fuego con sésamo, reducción de soja y jengibre, acompañado de wakame.',
    category: 'Principales',
    imageUrl: 'https://images.unsplash.com/photo-1501595091296-3a9f4fe6824a?auto=format&fit=crop&q=80&w=800',
    isSoldOut: false,
    isRecommended: true,
    isBestSeller: false,
  },
  {
    id: '4',
    name: 'Mousse de Chocolate y Avellana',
    price: 6500,
    description: 'Textura suave de chocolate belga al 70%, tierra de avellanas tostadas y frutos rojos.',
    category: 'Postres',
    imageUrl: 'https://images.unsplash.com/photo-1511914265872-c40672604a80?auto=format&fit=crop&q=80&w=800',
    isSoldOut: false,
    isRecommended: false,
    isBestSeller: false,
  },
  {
    id: '5',
    name: 'Ceviche de Reineta',
    price: 11900,
    description: 'Cubos de reineta fresca marinados en limón de Pica, cebolla morada, cilantro y un toque de ají limo.',
    category: 'Entrantes',
    imageUrl: 'https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?auto=format&fit=crop&q=80&w=800',
    isSoldOut: false,
    isRecommended: true,
    isBestSeller: true,
  },
  {
    id: '6',
    name: 'Lomo Saltado',
    price: 15500,
    description: 'Trozos de lomo liso salteados al wok con cebolla, tomate, especias y papas fritas crujientes.',
    category: 'Principales',
    imageUrl: 'https://images.unsplash.com/photo-1562158074-061033269637?auto=format&fit=crop&q=80&w=800',
    isSoldOut: false,
    isRecommended: false,
    isBestSeller: true,
  },
  {
    id: '7',
    name: 'Salmón a la Plancha',
    price: 14500,
    description: 'Filete de salmón austral sellado a la plancha, acompañado de puré rústico y vegetales salteados.',
    category: 'Principales',
    imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=800',
    isSoldOut: false,
    isRecommended: true,
    isBestSeller: false,
  },
  {
    id: '8',
    name: 'Tiramisú de la Casa',
    price: 5900,
    description: 'Clásico postre italiano con bizcochos soletilla remojados en café espresso y crema de mascarpone.',
    category: 'Postres',
    imageUrl: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=800',
    isSoldOut: false,
    isRecommended: false,
    isBestSeller: false,
  },
  {
    id: '9',
    name: 'Pisco Sour Catedral',
    price: 7500,
    description: 'Nuestro pisco sour premium preparado con pisco de 40°, limón de Pica y un toque secreto de la casa.',
    category: 'Bebidas',
    imageUrl: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=800',
    isSoldOut: false,
    isRecommended: true,
    isBestSeller: true,
  },
];

export const CATEGORIES: readonly Category[] = ['Todos', 'Entrantes', 'Principales', 'Postres', 'Bebidas'] as const;

export const TABLE_DATA = [
  { id: 't1', number: 1, capacity: 2, position: { x: 20, y: 20 } },
  { id: 't2', number: 2, capacity: 2, position: { x: 50, y: 20 } },
  { id: 't3', number: 3, capacity: 4, position: { x: 80, y: 20 } },
  { id: 't4', number: 4, capacity: 4, position: { x: 20, y: 50 } },
  { id: 't5', number: 5, capacity: 6, position: { x: 50, y: 50 } },
  { id: 't6', number: 6, capacity: 4, position: { x: 80, y: 50 } },
  { id: 't7', number: 7, capacity: 2, position: { x: 20, y: 80 } },
  { id: 't8', number: 8, capacity: 2, position: { x: 50, y: 80 } },
  { id: 't9', number: 9, capacity: 8, position: { x: 80, y: 80 } },
];

export const TIME_SLOTS = [
  '13:00', '14:30', '16:00', '19:00', '20:30', '22:00'
];

export const formatPrice = (price: number) => {
  return `$${new Intl.NumberFormat('es-CL').format(price)}`;
};
