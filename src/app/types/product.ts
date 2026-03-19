export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  stock: number;
  rating: number;
}

export type Category = 'Tümü' | 'Elektronik' | 'Giyim' | 'Ev & Yaşam' | 'Spor' | 'Kitap';
