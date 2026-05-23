export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  /** Secondary URL if primary image fails to load (e.g. broken Unsplash link). */
  imageFallback?: string;
  category: 'Anti Pasti' | 'Pizzas' | 'Pasta' | 'Mains';
  isVeg: boolean;
  isChefRecommended?: boolean;
  ingredients?: string[];
}

export const menuItems: MenuItem[] = [
  // Anti Pasti
  {
    id: 'ap1',
    name: 'Bruschetta Classica',
    description: 'Toasted bread with fresh tomatoes, basil, garlic, and extra virgin olive oil',
    price: 12,
    image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=800',
    category: 'Anti Pasti',
    isVeg: true,
    isChefRecommended: true,
    ingredients: ['Tomato', 'Basil', 'Garlic', 'Olive Oil'],
  },
  {
    id: 'ap2',
    name: 'Caprese Salad',
    description: 'Fresh mozzarella, ripe tomatoes, basil leaves, balsamic reduction',
    price: 14,
    image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=800',
    category: 'Anti Pasti',
    isVeg: true,
    ingredients: ['Mozzarella', 'Tomato', 'Basil', 'Balsamic'],
  },
  {
    id: 'ap3',
    name: 'Prosciutto e Melone',
    description: 'Imported Italian prosciutto with sweet cantaloupe melon',
    price: 16,
    image: 'https://images.unsplash.com/photo-1600555379765-f82335a7b1b0?w=800',
    category: 'Anti Pasti',
    isVeg: false,
    isChefRecommended: true,
    ingredients: ['Prosciutto', 'Melon'],
  },

  // Pizzas
  {
    id: 'pz1',
    name: 'Margherita Classica',
    description: 'San Marzano tomato sauce, fresh mozzarella, basil, extra virgin olive oil',
    price: 18,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800',
    category: 'Pizzas',
    isVeg: true,
    isChefRecommended: true,
    ingredients: ['Tomato', 'Mozzarella', 'Basil'],
  },
  {
    id: 'pz2',
    name: 'Quattro Formaggi',
    description: 'Four cheese blend: mozzarella, gorgonzola, parmesan, fontina',
    price: 22,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800',
    category: 'Pizzas',
    isVeg: true,
    ingredients: ['Mozzarella', 'Gorgonzola', 'Parmesan', 'Fontina'],
  },
  {
    id: 'pz3',
    name: 'Diavola',
    description: 'Spicy salami, fresh mozzarella, chili flakes, tomato sauce',
    price: 20,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800',
    category: 'Pizzas',
    isVeg: false,
    ingredients: ['Salami', 'Mozzarella', 'Chili', 'Tomato'],
  },
  {
    id: 'pz4',
    name: 'Prosciutto e Rucola',
    description: 'Prosciutto, arugula, parmesan shavings, cherry tomatoes',
    price: 24,
    image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=800',
    category: 'Pizzas',
    isVeg: false,
    isChefRecommended: true,
    ingredients: ['Prosciutto', 'Arugula', 'Parmesan', 'Cherry Tomatoes'],
  },

  // Pasta
  {
    id: 'pa1',
    name: 'Spaghetti Carbonara',
    description: 'Classic Roman pasta with guanciale, pecorino, egg yolk, black pepper',
    price: 20,
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800',
    category: 'Pasta',
    isVeg: false,
    isChefRecommended: true,
    ingredients: ['Guanciale', 'Pecorino', 'Egg', 'Black Pepper'],
  },
  {
    id: 'pa2',
    name: 'Penne Arrabbiata',
    description: 'Spicy tomato sauce with garlic, red chili, parsley',
    price: 16,
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800',
    category: 'Pasta',
    isVeg: true,
    ingredients: ['Tomato', 'Garlic', 'Chili', 'Parsley'],
  },
  {
    id: 'pa3',
    name: 'Fettuccine Alfredo',
    description: 'Creamy parmesan sauce with butter and fresh fettuccine',
    price: 18,
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=800',
    category: 'Pasta',
    isVeg: true,
    ingredients: ['Cream', 'Parmesan', 'Butter'],
  },
  {
    id: 'pa4',
    name: 'Tagliatelle al Tartufo',
    description: 'Fresh tagliatelle with black truffle, butter, and parmesan',
    price: 32,
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800',
    category: 'Pasta',
    isVeg: true,
    isChefRecommended: true,
    ingredients: ['Truffle', 'Butter', 'Parmesan'],
  },

  // Mains
  {
    id: 'm1',
    name: 'Osso Buco',
    description: 'Braised veal shanks with saffron risotto and gremolata',
    price: 38,
    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800',
    category: 'Mains',
    isVeg: false,
    isChefRecommended: true,
    ingredients: ['Veal', 'Saffron', 'Risotto'],
  },
  {
    id: 'm2',
    name: 'Branzino al Limone',
    description: 'Pan-seared Mediterranean sea bass with lemon caper sauce',
    price: 34,
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800',
    category: 'Mains',
    isVeg: false,
    isChefRecommended: true,
    ingredients: ['Sea Bass', 'Lemon', 'Capers'],
  },
  {
    id: 'm3',
    name: 'Bistecca Fiorentina',
    description: 'Grilled T-bone steak with rosemary, garlic, and olive oil',
    price: 48,
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=800',
    category: 'Mains',
    isVeg: false,
    ingredients: ['Beef', 'Rosemary', 'Garlic'],
  },
  {
    id: 'm4',
    name: 'Melanzane alla Parmigiana',
    description: 'Layered eggplant with tomato sauce, mozzarella, and parmesan',
    price: 22,
    image:
      'https://images.unsplash.com/photo-1498579150354-977475b7ea0b?w=800&q=80&auto=format&fit=crop',
    imageFallback:
      'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=800&q=80&auto=format&fit=crop',
    category: 'Mains',
    isVeg: true,
    ingredients: ['Eggplant', 'Tomato', 'Mozzarella', 'Parmesan'],
  },
];

export const categories = ['Anti Pasti', 'Pizzas', 'Pasta', 'Mains'] as const;
