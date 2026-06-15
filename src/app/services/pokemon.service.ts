import { Injectable, signal } from '@angular/core';

export interface Pokemon {
  name: string;
  type: string;
  item: string;
  desc: string;
  region: 'Kanto' | 'Johto' | 'Hoenn';
}

@Injectable({ providedIn: 'root' })
export class PokemonService {
  pokemonList = signal<Pokemon[]>([
    { name: 'Pikachu', type: 'Electric', item: 'Light Ball', desc: 'Mouse Pokemon that stores electricity in its cheeks.', region: 'Kanto' },
    { name: 'Charizard', type: 'Fire/Flying', item: 'Charcoal', desc: 'Spits fire that is hot enough to melt boulders.', region: 'Kanto' },
    { name: 'Cyndaquil', type: 'Fire', item: 'Charcoal', desc: 'Shy Pokemon that hides behind its flames.', region: 'Johto' },
    { name: 'Totodile', type: 'Water', item: 'Mystic Water', desc: 'Rough and energetic with powerful jaws.', region: 'Johto' },
    { name: 'Treecko', type: 'Grass', item: 'Miracle Seed', desc: 'Calm and composed, it lives in giant trees.', region: 'Hoenn' },
    { name: 'Mudkip', type: 'Water', item: 'Mystic Water', desc: 'Uses the fin on its head to sense changes in water.', region: 'Hoenn' }
  ]);
}