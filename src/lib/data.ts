import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string): ImagePlaceholder | undefined => PlaceHolderImages.find(img => img.id === id);

// This data is now for demonstration purposes and will be replaced by Firestore data.
export const restaurants = [
  {
    id: '1',
    slug: 'burger-palace',
    name: 'Burger Palace',
    cuisine: 'American',
    rating: 4.5,
    image: getImage('restaurant-1'),
  },
  {
    id: '2',
    slug: 'pizzaria-delight',
    name: 'Pizzaria Delight',
    cuisine: 'Italian',
    rating: 4.8,
    image: getImage('restaurant-2'),
  },
  {
    id: '3',
    slug: 'sushi-zen',
    name: 'Sushi Zen',
    cuisine: 'Japanese',
    rating: 4.6,
    image: getImage('restaurant-3'),
  },
];

export const menuCategories = [
    { id: 'appetizers', name: 'Entradas' },
    { id: 'main-courses', name: 'Pratos Principais' },
    { id: 'desserts', name: 'Sobremesas' },
    { id: 'drinks', name: 'Bebidas' },
];

export const menuItems = [
    { id: '1', name: 'Gourmet Burger', description: 'Juicy beef patty with cheese, lettuce, and special sauce.', price: 25.99, category: 'main-courses', image: getImage('menu-burger') },
    { id: '2', name: 'Pepperoni Pizza', description: 'Classic pizza with rich tomato sauce and pepperoni.', price: 45.50, category: 'main-courses', image: getImage('menu-pizza') },
    { id: '3', name: 'Sushi Combo', description: 'A selection of 12 fresh sushi pieces.', price: 52.00, category: 'main-courses', image: getImage('menu-sushi') },
    { id: '4', name: 'Caesar Salad', description: 'Crisp romaine lettuce with Caesar dressing and croutons.', price: 19.50, category: 'appetizers', image: getImage('menu-salad') },
    { id: '5', name: 'Iced Lemonade', description: 'Freshly squeezed lemonade, served chilled.', price: 8.00, category: 'drinks', image: getImage('menu-drink') },
    { id: '6', name: 'Chocolate Cake', description: 'Rich and moist chocolate cake.', price: 15.00, category: 'desserts', image: getImage('menu-dessert') },
    { id: '7', name: 'Onion Rings', description: 'Crispy fried onion rings.', price: 12.00, category: 'appetizers', image: getImage('menu-onions')},
    { id: '8', name: 'Coca-cola', description: '350ml can', price: 5.00, category: 'drinks', image: getImage('menu-coke') },
];


export const dashboardStats = {
  totalRevenue: 45231.89,
  subscriptions: 2350,
  sales: 12234,
  activeNow: 573,
};

export const salesData = [
    { name: 'Jan', total: Math.floor(Math.random() * 5000) + 1000 },
    { name: 'Feb', total: Math.floor(Math.random() * 5000) + 1000 },
    { name: 'Mar', total: Math.floor(Math.random() * 5000) + 1000 },
    { name: 'Apr', total: Math.floor(Math.random() * 5000) + 1000 },
    { name: 'May', total: Math.floor(Math.random() * 5000) + 1000 },
    { name: 'Jun', total: Math.floor(Math.random() * 5000) + 1000 },
    { name: 'Jul', total: Math.floor(Math.random() * 5000) + 1000 },
    { name: 'Aug', total: Math.floor(Math.random() * 5000) + 1000 },
    { name: 'Sep', total: Math.floor(Math.random() * 5000) + 1000 },
    { name: 'Oct', total: Math.floor(Math.random() * 5000) + 1000 },
    { name: 'Nov', total: Math.floor(Math.random() * 5000) + 1000 },
    { name: 'Dec', total: Math.floor(Math.random() * 5000) + 1000 },
];

export const recentSales = [
    {
      id: '1',
      name: 'Olivia Martin',
      email: 'olivia.martin@email.com',
      amount: 1999.00,
      avatar: getImage('avatar-1'),
    },
    {
      id: '2',
      name: 'Jackson Lee',
      email: 'jackson.lee@email.com',
      amount: 39.00,
      avatar: getImage('avatar-2'),
    },
    {
      id: '3',
      name: 'Isabella Nguyen',
      email: 'isabella.nguyen@email.com',
      amount: 299.00,
      avatar: getImage('avatar-3'),
    },
    {
      id: '4',
      name: 'William Kim',
      email: 'will@email.com',
      amount: 99.00,
      avatar: getImage('avatar-4'),
    },
    {
      id: '5',
      name: 'Sofia Davis',
      email: 'sofia.davis@email.com',
      amount: 39.00,
      avatar: getImage('avatar-5'),
    },
];

// This user object is now for demonstration purposes and will be replaced by the authenticated user.
export const user = {
    name: 'Sofia Davis',
    email: 'sofia.davis@email.com',
    avatar: getImage('avatar-5'),
}

export const orders = [
  {
    id: 'ORDER-001',
    customerName: 'João Silva',
    status: 'Entregue',
    date: '2024-07-28',
    total: 45.98,
  },
    {
    id: 'ORDER-002',
    customerName: 'Maria Garcia',
    status: 'Em andamento',
    date: '2024-07-28',
    total: 89.90,
  },
   {
    id: 'ORDER-003',
    customerName: 'Pedro Martins',
    status: 'Entregue',
    date: '2024-07-27',
    total: 25.50,
  },
  {
    id: 'ORDER-004',
    customerName: 'Ana Costa',
    status: 'Cancelado',
    date: '2024-07-26',
    total: 15.00,
  },
   {
    id: 'ORDER-005',
    customerName: 'Lucas Almeida',
    status: 'Entregue',
    date: '2024-07-25',
    total: 120.00,
  },
];
