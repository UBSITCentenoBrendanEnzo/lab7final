import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Hoenn } from './services/hoenn';
import { Kanto } from './components/kanto/kanto';
import { Johto } from './components/johto/johto';
import { Pokemart } from './components/pokemart/pokemart.component';
export const routes: Routes = [

  {
    path: 'home',
    component: Home
  },

  {
    path: 'kanto',
    component: Kanto
  },

  {
    path: 'johto',
    component: Johto
  },

  {
    path: 'hoenn',
    component: Hoenn
  },

  { path: 'pokemart', component: Pokemart },

  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  }

];