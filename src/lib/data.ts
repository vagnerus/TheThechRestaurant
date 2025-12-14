import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string): ImagePlaceholder | undefined => PlaceHolderImages.find(img => img.id === id);

// This data is now for demonstration purposes and will be replaced by Firestore data.
export const restaurants: any[] = [];
export const menuCategories: any[] = [];
export const menuItems: any[] = [];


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
