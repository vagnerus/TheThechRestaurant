export type Restaurant = {
    id: string;
    ownerId: string;
    name: string;
    description: string;
    address: string;
    phone: string;
    businessHours: string;
    imageUrl?: string;
    cuisine?: string; 
}

export type MenuCategory = {
    id: string;
    restaurantId: string;
    name: string;
    description?: string;
}

export type MenuItem = {
    id: string;
    categoryId: string;
    name: string;
    description?: string;
    price: number;
    imageUrl?: string;
}

export type Order = {
    id: string;
    customerId: string;
    restaurantId: string;
    orderDate: string; // Should be Timestamp
    status: string;
    totalAmount: number;
    paymentMethod?: string;
}

export type OrderItem = {
    id: string;
    orderId: string;
    menuItemId: string;
    quantity: number;
    itemPrice: number;
}

export type User = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    address?: string;
    userType: 'customer' | 'owner' | 'admin';
}

export type Report = {
    id: string;
    restaurantId: string;
    reportType: string;
    dateGenerated: string; // Should be Timestamp
    data: string; // Serialized
}

export type CartItem = {
    id: string;
    name: string;
    price: number;
    quantity: number;
    imageUrl?: string;
    restaurantId: string;
    restaurantName: string;
};
