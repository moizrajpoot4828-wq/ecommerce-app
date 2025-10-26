// src/types/index.ts

// Product type
export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
}

// CartItem type -> Product + quantity
export interface CartItem extends Product {
  quantity: number;
}

