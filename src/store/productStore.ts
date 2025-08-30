import { create } from 'zustand';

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

interface ProductStore {
  searchTerm: string;
  selectedCategory: string;
  setSearchTerm: (term: string) => void;
  setSelectedCategory: (category: string) => void;
}

export const useProductStore = create<ProductStore>((set) => ({
  searchTerm: '',
  selectedCategory: 'all',
  setSearchTerm: (term: string) => set({ searchTerm: term }),
  setSelectedCategory: (category: string) => set({ selectedCategory: category }),
}));