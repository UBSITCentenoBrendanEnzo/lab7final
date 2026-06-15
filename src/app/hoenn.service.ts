import { Injectable, signal } from '@angular/core';

export interface GymLeader {
  name: string;
  town: string;
  specialty: string;
  badge: string;
  pokemon: string[];
}

@Injectable({ providedIn: 'root' })
export class HoennService {
  hoennLeaders = signal<GymLeader[]>([
    { name: 'Roxanne', town: 'Rustboro City', specialty: 'Rock', badge: 'Stone Badge', pokemon: ['Geodude', 'Nosepass'] },
    { name: 'Brawly', town: 'Dewford Town', specialty: 'Fighting', badge: 'Knuckle Badge', pokemon: ['Machop', 'Makuhita'] },
    { name: 'Wattson', town: 'Mauville City', specialty: 'Electric', badge: 'Dynamo Badge', pokemon: ['Magnemite', 'Voltorb', 'Magneton'] },
    { name: 'Flannery', town: 'Lavaridge Town', specialty: 'Fire', badge: 'Heat Badge', pokemon: ['Numel', 'Slugma', 'Torkoal'] },
    { name: 'Norman', town: 'Petalburg City', specialty: 'Normal', badge: 'Balance Badge', pokemon: ['Slakoth', 'Vigoroth', 'Slaking'] },
    { name: 'Winona', town: 'Fortree City', specialty: 'Flying', badge: 'Feather Badge', pokemon: ['Swablu', 'Tropius', 'Pelipper', 'Skarmory'] },
    { name: 'Tate & Liza', town: 'Mossdeep City', specialty: 'Psychic', badge: 'Mind Badge', pokemon: ['Xatu', 'Claydol', 'Solrock', 'Lunatone'] },
    { name: 'Wallace', town: 'Sootopolis City', specialty: 'Water', badge: 'Rain Badge', pokemon: ['Luvdisc', 'Whiscash', 'Sealeo', 'Seaking', 'Milotic'] }
  ]);
}