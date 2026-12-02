const shopName = 'Фотостудия «Свет»';
const currency = '₽';

const rooms = [
  {
    id: 1,
    title: 'Зал «Лофт»',
    category: 'portrait',
    price: 4500,
    discountPercent: 10,
    rating: 4.8,
    isAvailable: true,
    image: 'images/loft.png',
    description: 'Просторный зал с кирпичной стеной и панорамным окном.',
    features: ['кирпичная стена', 'панорамное окно', 'софтбоксы']
  },
  {
    id: 2,
    title: 'Зал «Минимализм»',
    category: 'portrait',
    price: 5000,
    discountPercent: 0,
    rating: 4.9,
    isAvailable: true,
    image: 'images/minimal.png',
    description: 'Светлый зал с белыми стенами и мягким светом.',
    features: ['белый циклорама', 'мягкий свет', 'гримёрка']
  },
  {
    id: 3,
    title: 'Зал «Тёмный»',
    category: 'lovestory',
    price: 5500,
    discountPercent: 15,
    rating: 4.6,
    isAvailable: true,
    image: 'images/dark.jpg',
    description: 'Драматичный зал с тёмными стенами и импульсным светом.',
    features: ['тёмные стены', 'импульсный свет', 'драма']
  },
  {
    id: 4,
    title: 'Зал «Белый»',
    category: 'content',
    price: 3800,
    discountPercent: 0,
    rating: 4.7,
    isAvailable: true,
    image: 'images/white.png',
    description: 'Классический белый циклорама для предметной и портретной съёмки.',
    features: ['циклорама', 'предметка', 'портрет']
  },
  {
    id: 5,
    title: 'Зал «Ретро»',
    category: 'portrait',
    price: 4000,
    discountPercent: 5,
    rating: 4.5,
    isAvailable: true,
    image: 'images/retro.png',
    description: 'Ностальгический зал с плёночной камерой и винтажным светом.',
    features: ['винтаж', 'плёнка', 'тёплый свет']
  },
  {
    id: 6,
    title: 'Зал «Зелёный»',
    category: 'family',
    price: 4600,
    discountPercent: 0,
    rating: 4.8,
    isAvailable: true,
    image: 'images/green.jpg',
    description: 'Зал с живыми растениями и природным светом для естественных кадров.',
    features: ['растения', 'природный свет', 'семейный']
  },
  {
    id: 7,
    title: 'Зал «Арт»',
    category: 'content',
    price: 5200,
    discountPercent: 20,
    rating: 4.9,
    isAvailable: false,
    image: 'images/art.jpg',
    description: 'Яркий зал с граффити и цветными акцентами для креативных съёмок.',
    features: ['граффити', 'цвет', 'креатив']
  }
];

const categories = {
  portrait: 'Портрет',
  lovestory: 'Love Story',
  family: 'Семейная',
  content: 'Контент'
};