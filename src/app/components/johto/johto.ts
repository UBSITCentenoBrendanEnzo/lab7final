import { Component } from '@angular/core';
import { GymLeader } from '../../models/gym-leader.model';
import { LeaderInfo } from '../../leader-info/leader-info';

@Component({
  selector: 'app-johto',
  standalone: true,
  imports: [LeaderInfo],
  templateUrl: './johto.html',
  styleUrls: ['./johto.css']
})
export class Johto {
  johtoLeaders: GymLeader[] = [
    {
      name: 'Falkner',
      type: 'Flying',
      location: 'Violet City',
      badge: 'Zephyr Badge',
      monologue: 'The magnificent bird Pokémon of the sky shall bring us victory!',
      themeColor: '#4682B4',
      pokemonTeam: [
        { name: 'Pidgey', level: 7 },
        { name: 'Pidgeotto', level: 9 }
      ]
    },
    {
      name: 'Bugsy',
      type: 'Bug',
      location: 'Azalea Town',
      badge: 'Hive Badge',
      monologue: 'I am the walking encyclopedia of insect Pokémon! Don\'t underestimate bug power!',
      themeColor: '#9ACD32',
      pokemonTeam: [
        { name: 'Scyther', level: 17 },
        { name: 'Metapod', level: 15 },
        { name: 'Kakuna', level: 15 }
      ]
    },
    {
      name: 'Whitney',
      type: 'Normal',
      location: 'Goldenrod City',
      badge: 'Plain Badge',
      monologue: 'My Pokémon are super cute, but my Miltank\'s Rollout will make you cry!',
      themeColor: '#FF69B4',
      pokemonTeam: [
        { name: 'Clefairy', level: 18 },
        { name: 'Miltank', level: 20 }
      ]
    },
    {
      name: 'Morty',
      type: 'Ghost',
      location: 'Ecruteak City',
      badge: 'Fog Badge',
      monologue: 'I can see the hidden spirits. Can your Pokémon touch what isn\'t truly there?',
      themeColor: '#9400D3',
      pokemonTeam: [
        { name: 'Gastly', level: 21 },
        { name: 'Haunter', level: 23 },
        { name: 'Gengar', level: 25 }
      ]
    },
    {
      name: 'Chuck',
      type: 'Fighting',
      location: 'Cianwood City',
      badge: 'Storm Badge',
      monologue: 'We crush rocks daily! Test your raw physical power against my fighting spirit!',
      themeColor: '#A0522D',
      pokemonTeam: [
        { name: 'Primeape', level: 29 },
        { name: 'Poliwrath', level: 31 }
      ]
    },
    {
      name: 'Jasmine',
      type: 'Steel',
      location: 'Olivine City',
      badge: 'Mineral Badge',
      monologue: 'Do you know about the Steel type? It is cold, shiny, and completely unbreakable!',
      themeColor: '#708090',
      pokemonTeam: [
        { name: 'Magnemite', level: 30 },
        { name: 'Steelix', level: 35 }
      ]
    },
    {
      name: 'Pryce',
      type: 'Ice',
      location: 'Mahogany Town',
      badge: 'Glacier Badge',
      monologue: 'I have trained in winter blizzards for fifty years. Prepare to freeze!',
      themeColor: '#00FFFF',
      pokemonTeam: [
        { name: 'Seel', level: 27 },
        { name: 'Dewgong', level: 29 },
        { name: 'Piloswine', level: 31 }
      ]
    },
    {
      name: 'Clair',
      type: 'Dragon',
      location: 'Blackthorn City',
      badge: 'Rising Badge',
      monologue: 'I hold the bloodline of legendary dragon tamers! You are not ready for this power!',
      themeColor: '#00008B',
      pokemonTeam: [
        { name: 'Dragonair', level: 35 },
        { name: 'Kingdra', level: 40 }
      ]
    }
  ];

  onMonologueNotification(leaderName: string): void {
    console.log(`Johto Parent: Monologue toggled for ${leaderName}`);
  }
}