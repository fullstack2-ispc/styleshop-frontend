import { Injectable } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
}

@Injectable({ providedIn: 'root' })
export class ProductService {

  private products: Product[] = [
    {
      id: 1,
      name: 'Remera Básica',
      description: 'Remera de algodón 100%, corte regular.',
      price: 15000,
      image: 'https://placehold.co/400x300?text=Remera'
    },
    {
      id: 2,
      name: 'Jean Slim',
      description: 'Jean elastizado, tiro medio.',
      price: 32000,
      image: 'https://placehold.co/400x300?text=Jean'
    },
    {
      id: 3,
      name: 'Campera Liviana',
      description: 'Campera con cierre, ideal para este otoño.',
      price: 48000,
      image: 'https://placehold.co/400x300?text=Campera'
    }
  ];

  getAll(): Product[] {
    return this.products;
  }

  getById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }
}
