export interface DrinkProduct {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  type: 'hot' | 'cold';
  taste: 'sweet' | 'bitter';
  texture: 'creamy' | 'strong';
}

export const drinks: DrinkProduct[] = [
  {
    id: 'drink-vanilla-latte',
    name: 'Vanilla Latte',
    description: 'Smooth espresso with steamed milk and vanilla syrup',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&q=80',
    price: 5.5,
    type: 'hot',
    taste: 'sweet',
    texture: 'creamy',
  },
  {
    id: 'drink-iced-caramel-macchiato',
    name: 'Iced Caramel Macchiato',
    description: 'Espresso with vanilla, milk, and caramel drizzle over ice',
    image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400&q=80',
    price: 6.5,
    type: 'cold',
    taste: 'sweet',
    texture: 'creamy',
  },
  {
    id: 'drink-espresso',
    name: 'Espresso',
    description: 'Pure, intense shot of Italian espresso',
    image: 'https://images.unsplash.com/photo-1602320574582-741740d4fcd7?w=400&q=80',
    price: 3.5,
    type: 'hot',
    taste: 'bitter',
    texture: 'strong',
  },
  {
    id: 'drink-cold-brew',
    name: 'Cold Brew',
    description: 'Smooth, low-acid coffee steeped for 12 hours',
    image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400&q=80',
    price: 5,
    type: 'cold',
    taste: 'bitter',
    texture: 'strong',
  },
  {
    id: 'drink-cappuccino',
    name: 'Cappuccino',
    description: 'Espresso with steamed milk and rich foam',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80',
    price: 4.5,
    type: 'hot',
    taste: 'bitter',
    texture: 'creamy',
  },
  {
    id: 'drink-iced-vanilla-cream',
    name: 'Iced Vanilla Sweet Cream',
    description: 'Cold brew with house-made vanilla sweet cream',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80',
    price: 6,
    type: 'cold',
    taste: 'sweet',
    texture: 'creamy',
  },
  {
    id: 'drink-americano',
    name: 'Americano',
    description: 'Espresso with hot water, smooth and bold',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&q=80',
    price: 4,
    type: 'hot',
    taste: 'bitter',
    texture: 'strong',
  },
  {
    id: 'drink-iced-mocha',
    name: 'Iced Mocha',
    description: 'Espresso with chocolate, milk, and whipped cream',
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=400&q=80',
    price: 6.5,
    type: 'cold',
    taste: 'sweet',
    texture: 'creamy',
  },
];
