import { Component } from '@angular/core';
import { GymLeader } from '../../models/gym-leader.model';
import { LeaderInfo } from '../../leader-info/leader-info';

@Component({
  selector: 'app-kanto',
  standalone: true,
  imports: [LeaderInfo],
  templateUrl: './kanto.html',
  styleUrls: ['./kanto.css']
})
export class Kanto {
  kantoLeaders: GymLeader[] = [
    {
      name: 'Brock',
      type: 'Rock',
      location: 'Pewter City',
      badge: 'Boulder Badge',
      monologue: 'My rock-hard willpower is evident in my Pokémon! My defense is impenetrable!',
      themeColor: '#8B7355',
      pokemonTeam: [
        { name: 'Geodude', level: 12 },
        { name: 'Onix', level: 14 }
      ]
    },
    {
      name: 'Misty',
      type: 'Water',
      location: 'Cerulean City',
      badge: 'Cascade Badge',
      monologue: 'I am a master of Water-type Pokémon! Get ready to drown in defeat!',
      themeColor: '#00BFFF',
      pokemonTeam: [
        { name: 'Staryu', level: 18 },
        { name: 'Starmie', level: 21 }
      ]
    },
    {
      name: 'Lt. Surge',
      type: 'Electric',
      location: 'Vermilion City',
      badge: 'Thunder Badge',
      monologue: 'You are in the big leagues now, baby! My electric Pokémon will shock you!',
      themeColor: '#E6B800',
      pokemonTeam: [
        { name: 'Voltorb', level: 21 },
        { name: 'Pikachu', level: 18 },
        { name: 'Raichu', level: 24 }
      ]
    },
    {
      name: 'Erika',
      type: 'Grass',
      location: 'Celadon City',
      badge: 'Rainbow Badge',
      monologue: 'My nature-loving Grass Pokémon thrive under the beautiful rainbow.',
      themeColor: '#228B22',
      pokemonTeam: [
        { name: 'Victreebel', level: 29 },
        { name: 'Tangela', level: 24 },
        { name: 'Vileplume', level: 29 }
      ]
    },
    {
      name: 'Koga',
      type: 'Poison',
      location: 'Fuchsia City',
      badge: 'Soul Badge',
      monologue: 'Fwahahaha! A mere child cannot best the toxic traps of a ninja master!',
      themeColor: '#4B0082',
      pokemonTeam: [
        { name: 'Koffing', level: 37 },
        { name: 'Muk', level: 39 },
        { name: 'Weezing', level: 43 }
      ]
    },
    {
      name: 'Sabrina',
      type: 'Psychic',
      location: 'Saffron City',
      badge: 'Marsh Badge',
      monologue: 'I dislike fighting, but my psychic powers can predict your every single move.',
      themeColor: '#BA55D3',
      pokemonTeam: [
        { name: 'Kadabra', level: 38 },
        { name: 'Mr. Mime', level: 37 },
        { name: 'Alakazam', level: 43 }
      ]
    },
    {
      name: 'Blaine',
      type: 'Fire',
      location: 'Cinnabar Island',
      badge: 'Volcano Badge',
      monologue: 'You better have some Burn Heal! My fiery passion cannot be extinguished!',
      themeColor: '#FF4500',
      pokemonTeam: [
        { name: 'Growlithe', level: 42 },
        { name: 'Ponyta', level: 40 },
        { name: 'Rapidash', level: 42 },
        { name: 'Magmar', level: 47 }
      ]
    },
    {
      name: 'Giovanni',
      type: 'Ground',
      location: 'Viridian City',
      badge: 'Earth Badge',
      monologue: 'Welcome to my true hideout! Prepare to feel the crushing weight of the earth!',
      themeColor: '#8B4513',
      pokemonTeam: [
        { name: 'Rhyhorn', level: 45 },
        { name: 'Dugtrio', level: 42 },
        { name: 'Nidoqueen', level: 44 },
        { name: 'Nidoking', level: 50 }
      ]
    }
  ];

  onMonologueNotification(leaderName: string): void {
    console.log(`Kanto Parent: Monologue toggled for ${leaderName}`);
  }
}