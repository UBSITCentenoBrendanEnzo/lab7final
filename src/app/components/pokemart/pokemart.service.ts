import { Injectable, signal, computed } from '@angular/core';

export interface Item { name: string; price: number; desc: string; icon: string; }

@Injectable({ providedIn: 'root' })
export class PokemartService {
  cart = signal<Item[]>([]);
  
  // Total cost computed automatically from the cart signal
  totalCost = computed(() => this.cart().reduce((sum, item) => sum + item.price, 0));

  addToCart(item: Item) {
    this.cart.update(list => [...list, item]);
  }
}