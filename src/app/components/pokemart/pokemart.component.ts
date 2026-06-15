
import { Component, inject } from '@angular/core';
import { PokemartService, Item } from './pokemart.service';

@Component({
  selector: 'app-pokemart',
  standalone: true,
  templateUrl: './pokemart.html',
  styleUrls: ['./pokemart.css']
})
export class Pokemart {
  protected martService = inject(PokemartService);
  

items: Item[] = [
    { name: 'Potion', price: 200, icon: '🧪', desc: 'Restores 20HP' },
    { name: 'Pokeball', price: 300, icon: '🔴', desc: 'Used to catch Pokemon' },
    { name: 'Super Potion', price: 700, icon: '⚗️', desc: 'Restores 50HP' },
    { name: 'Antidote', price: 100, icon: '💊', desc: 'Cures poison' },
    { name: 'Paralyze Heal', price: 200, icon: '⚡', desc: 'Cures paralysis' },
    { name: 'Awakening', price: 250, icon: '💤', desc: 'Wakes up sleeping Pokemon' },
    { name: 'Burn Heal', price: 250, icon: '🔥', desc: 'Cures burns' },
    { name: 'Ice Heal', price: 250, icon: '❄️', desc: 'Cures freeze' },
    { name: 'Full Heal', price: 600, icon: '✨', desc: 'Cures all status' },
    { name: 'Revive', price: 1500, icon: '❤️', desc: 'Revives fainted Pokemon' }
  ];
}