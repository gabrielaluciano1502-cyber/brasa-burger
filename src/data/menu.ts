import { Addon, CategoryId, MenuItem } from '../types';

export const CATEGORY_TABS: { id: CategoryId; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'hamburgueres', label: 'Hambúrgueres' },
  { id: 'combos', label: 'Combos' },
  { id: 'porcoes', label: 'Porções' },
  { id: 'bebidas', label: 'Bebidas' },
];

export const CATEGORY_LABELS: Record<Exclude<CategoryId, 'todos'>, string> = {
  hamburgueres: 'Hambúrgueres',
  combos: 'Combos',
  porcoes: 'Porções',
  bebidas: 'Bebidas',
};

export const ADDONS: Addon[] = [
  {
    id: 'bacon-extra',
    name: 'Bacon extra',
    price: 5.0,
    categories: ['hamburgueres', 'combos', 'porcoes'],
  },
  {
    id: 'cheddar-extra',
    name: 'Cheddar extra',
    price: 4.0,
    categories: ['hamburgueres', 'combos', 'porcoes'],
  },
  {
    id: 'hamburguer-adicional',
    name: 'Hambúrguer adicional',
    price: 9.0,
    categories: ['hamburgueres', 'combos'],
  },
  {
    id: 'cebola-caramelizada',
    name: 'Cebola caramelizada',
    price: 3.0,
    categories: ['hamburgueres', 'combos'],
  },
  {
    id: 'molho-especial-extra',
    name: 'Molho especial extra',
    price: 2.0,
    categories: ['hamburgueres', 'combos', 'porcoes'],
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Hambúrgueres
  {
    id: 'brasa-classico',
    name: 'Brasa Clássico',
    category: 'hamburgueres',
    description:
      'Pão brioche, hambúrguer bovino de 160g, queijo cheddar, alface, tomate e molho especial.',
    price: 29.9,
    popular: true,
    image: '/src/assets/images/burger_classico_1798475078857.jpg',
    servingNote: 'Blend bovino 160g grelhado na brasa',
  },
  {
    id: 'bacon-supreme',
    name: 'Bacon Supreme',
    category: 'hamburgueres',
    description:
      'Pão brioche, hambúrguer bovino de 160g, cheddar, bacon crocante e molho barbecue.',
    price: 34.9,
    popular: true,
    image: '/src/assets/images/burger_bacon_supreme_1798475079223.jpg',
    servingNote: 'Bacon defumado em tiras grossas',
  },
  {
    id: 'double-brasa',
    name: 'Double Brasa',
    category: 'hamburgueres',
    description:
      'Dois hambúrgueres bovinos de 120g, queijo cheddar duplo, cebola caramelizada e molho especial.',
    price: 39.9,
    popular: true,
    image: '/src/assets/images/burger_double_brasa_1798475079444.jpg',
    servingNote: '240g de carne selecionada na brasa',
  },
  {
    id: 'crispy-chicken',
    name: 'Crispy Chicken',
    category: 'hamburgueres',
    description:
      'Frango empanado crocante, queijo, alface e maionese da casa.',
    price: 31.9,
    image: '/src/assets/images/burger_crispy_chicken_1798513308666.jpg',
    servingNote: 'Empanamento artesanal crocante',
  },
  {
    id: 'brasa-veggie',
    name: 'Brasa Veggie',
    category: 'hamburgueres',
    description:
      'Hambúrguer vegetal, queijo, alface, tomate e molho especial.',
    price: 32.9,
    image: '/src/assets/images/burger_brasa_veggie_1798513309157.jpg',
    servingNote: 'Opção vegetariana selada na chapa',
  },

  // Combos
  {
    id: 'combo-classico',
    name: 'Combo Clássico',
    category: 'combos',
    description:
      'Brasa Clássico, batata frita individual e refrigerante lata.',
    price: 39.9,
    popular: true,
    image: '/src/assets/images/combo_classico_1798513309757.jpg',
    servingNote: 'Serve 1 pessoa · Economia de R$ 8,90',
  },
  {
    id: 'combo-supreme',
    name: 'Combo Supreme',
    category: 'combos',
    description:
      'Bacon Supreme, batata frita individual e refrigerante lata.',
    price: 44.9,
    popular: true,
    visualVariant: 'combo-supreme',
    servingNote: 'Serve 1 pessoa · Economia de R$ 8,90',
  },
  {
    id: 'combo-duplo',
    name: 'Combo Duplo',
    category: 'combos',
    description: 'Dois Brasa Clássicos e duas bebidas em lata.',
    price: 69.9,
    visualVariant: 'combo-duplo',
    servingNote: 'Ideal para dividir · Serve 2 pessoas',
  },

  // Porções
  {
    id: 'batata-frita-p',
    name: 'Batata Frita P',
    category: 'porcoes',
    description: 'Porção individual de batatas crocantes.',
    price: 12.9,
    image: '/src/assets/images/fries_classic_1798513309591.jpg',
    sizeTag: 'P · 150g',
    servingNote: 'Aproximadamente 150g',
  },
  {
    id: 'batata-frita-g',
    name: 'Batata Frita G',
    category: 'porcoes',
    description: 'Porção grande de batatas crocantes.',
    price: 19.9,
    image: '/src/assets/images/fries_classic_1798513309591.jpg',
    sizeTag: 'G · 320g',
    imageZoom: true,
    servingNote: 'Ideal para compartilhar · 320g',
  },
  {
    id: 'batata-cheddar-bacon',
    name: 'Batata com Cheddar e Bacon',
    category: 'porcoes',
    description: 'Batatas fritas com cheddar cremoso e bacon crocante.',
    price: 24.9,
    popular: true,
    image: '/src/assets/images/fries_cheddar_bacon_1798475079396.jpg',
    servingNote: 'Porção generosa finalizada na hora',
  },
  {
    id: 'onion-rings',
    name: 'Onion Rings',
    category: 'porcoes',
    description: 'Anéis de cebola empanados e crocantes.',
    price: 18.9,
    image: '/src/assets/images/onion_rings_1798513309890.jpg',
    servingNote: '10 unidades sequinhas e douradas',
  },

  // Bebidas
  {
    id: 'coca-cola-lata',
    name: 'Coca-Cola Lata',
    category: 'bebidas',
    description: 'Refrigerante Coca-Cola original gelado, lata de 350ml.',
    price: 6.0,
    image: '/src/assets/images/drink_coca_cola_brand_1798513745890.jpg',
    servingNote: '350ml bem gelada',
  },
  {
    id: 'guarana-lata',
    name: 'Guaraná Antarctica Lata',
    category: 'bebidas',
    description: 'Refrigerante Guaraná Antarctica gelado, lata de 350ml.',
    price: 6.0,
    image: '/src/assets/images/drink_guarana_fix_1798513760154.jpg',
    servingNote: '350ml bem gelada',
  },
  {
    id: 'coca-zero-lata',
    name: 'Coca-Cola Zero Lata',
    category: 'bebidas',
    description: 'Refrigerante Coca-Cola Zero Açúcar gelado, lata de 350ml.',
    price: 6.0,
    image: '/src/assets/images/drink_coca_zero_brand_1798513748238.jpg',
    servingNote: '350ml zero açúcar',
  },
  {
    id: 'agua-mineral',
    name: 'Água Mineral Crystal',
    category: 'bebidas',
    description: 'Água mineral natural Crystal sem gás, garrafa de 500ml.',
    price: 4.0,
    image: '/src/assets/images/drink_agua_brand_1798513747907.jpg',
    servingNote: '500ml gelada',
  },
  {
    id: 'milkshake-chocolate',
    name: 'Milkshake de Chocolate',
    category: 'bebidas',
    description: 'Cremoso, intenso e batido na hora com calda de chocolate.',
    price: 16.9,
    popular: true,
    image: '/src/assets/images/milkshake_chocolate_1798475080101.jpg',
    servingNote: 'Copo 400ml',
  },
  {
    id: 'milkshake-morango',
    name: 'Milkshake de Morango',
    category: 'bebidas',
    description: 'Milkshake artesanal cremoso de morango com calda da fruta.',
    price: 16.9,
    image: '/src/assets/images/milkshake_morango_1798513310776.jpg',
    servingNote: 'Copo 400ml',
  },
];
