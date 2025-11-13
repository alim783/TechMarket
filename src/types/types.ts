export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  uid: string;
  email: string;
  name: string;
}

export interface AppState {
  products: Product[];
  filteredProducts: Product[];
  currentPage: number;
  itemsPerPage: number;
  totalPages: number;
  currentCategory: string;
  searchQuery: string;
  cart: CartItem[];
  user: User | null;
}