export interface Product {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
    rating: {
        rate: number;
        count: number;
    };
}

export interface CartItem extends Product {
    quantity: number;
}

export interface CartStore {
    items: CartItem[];
    addItem: (product: Product) => void;
    removeItem: (productId: number) => void;
    updateQuantity: (productId: number, quantity: number) => void;
    clearCart: () => void;
    getTotalItems: () => number;
    getTotalPrice: () => number;
}


export interface FavouriteStore {
    favouriteItems: Product[];
    addFavouriteItem: (product: Product) => void;
    removeFavouriteItem: (productId: number) => void;
    clearFavourite: () => void;
    getTotalFavouriteItems: () => number;
}

export interface AddProductFormData {
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
}

export interface ApiResponse<T> {
    data: T;
    error?: string;
    loading: boolean;
} 