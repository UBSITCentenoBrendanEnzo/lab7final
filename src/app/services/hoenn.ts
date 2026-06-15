import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GymLeader } from '../models/gym-leader.model';
import { LeaderInfo } from '../leader-info/leader-info';


@Component({
  selector: 'app-hoenn',
  standalone: true,
  imports: [
    CommonModule,
    LeaderInfo
  ],
  templateUrl: './hoenn.html',
  styleUrls: ['./hoenn.css']
})
export class Hoenn {


  hoennLeaders: GymLeader[] = [

    {
      name: 'Roxanne',
      type: 'Rock',
      location: 'Rustboro City',
      badge: 'Stone Badge',
      monologue: 'Rock Pokémon are strong and reliable!',
      themeColor: '#808080',
      pokemonTeam: [
        { name:'Geodude', level:12 },
        { name:'Nosepass', level:15 }
      ]
    },


    {
      name:'Brawly',
      type:'Fighting',
      location:'Dewford Town',
      badge:'Knuckle Badge',
      monologue:'My fighting spirit will win!',
      themeColor:'#A0522D',
      pokemonTeam:[
        { name:'Machop', level:16 },
        { name:'Makuhita', level:18 }
      ]
    },


    {
      name:'Wattson',
      type:'Electric',
      location:'Mauville City',
      badge:'Dynamo Badge',
      monologue:'Electric power is unbeatable!',
      themeColor:'#FFD700',
      pokemonTeam:[
        { name:'Magnemite', level:22 },
        { name:'Manectric', level:24 }
      ]
    },


    {
      name:'Flannery',
      type:'Fire',
      location:'Lavaridge Town',
      badge:'Heat Badge',
      monologue:'Feel the heat of my flames!',
      themeColor:'#FF4500',
      pokemonTeam:[
        { name:'Slugma', level:26 },
        { name:'Torkoal', level:28 }
      ]
    },


    {
      name:'Norman',
      type:'Normal',
      location:'Petalburg City',
      badge:'Balance Badge',
      monologue:'Normal Pokémon can be powerful!',
      themeColor:'#AAAAAA',
      pokemonTeam:[
        { name:'Slaking', level:30 },
        { name:'Vigoroth', level:30 }
      ]
    },


    {
      name:'Winona',
      type:'Flying',
      location:'Fortree City',
      badge:'Feather Badge',
      monologue:'The sky belongs to my Pokémon!',
      themeColor:'#1E90FF',
      pokemonTeam:[
        { name:'Swellow', level:33 },
        { name:'Altaria', level:35 }
      ]
    },


    {
      name:'Tate & Liza',
      type:'Psychic',
      location:'Mossdeep City',
      badge:'Mind Badge',
      monologue:'Two minds work as one!',
      themeColor:'#BA55D3',
      pokemonTeam:[
        { name:'Solrock', level:42 },
        { name:'Lunatone', level:42 }
      ]
    },


    {
      name:'Wallace',
      type:'Water',
      location:'Sootopolis City',
      badge:'Rain Badge',
      monologue:'Water flows with elegance!',
      themeColor:'#00BFFF',
      pokemonTeam:[
        { name:'Whiscash', level:40 },
        { name:'Milotic', level:45 }
      ]
    }

  ];


  onMonologueNotification(name:string){
    console.log(`Hoenn Parent: ${name}`);
  }

}