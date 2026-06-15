// src/app/app.ts
import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true, // Required by rubric 
  imports: [RouterOutlet, RouterLink, RouterLinkActive], // Required for navigation
  template: `
    <header class="main-header">
      <div class="header-container">
        <h1>UNIVERSITY OF BAGUIO</h1> <p>SCHOOL OF INFORMATION TECHNOLOGY</p> <p>APPDEV1 BSIT - Favorite Pokemon Directory</p> </div>
    </header>
    
    <nav>
      <a routerLink="/home" routerLinkActive="active">Home</a>
      <a routerLink="/kanto" routerLinkActive="active">Kanto Region</a>
      <a routerLink="/johto" routerLinkActive="active">Johto Region</a>
      <a routerLink="/hoenn" routerLinkActive="active">Hoenn Region</a>
      <a routerLink="/pokemart" routerLinkActive="active">Pokemart</a> </nav>
    
    <main class="content-area">
      <router-outlet></router-outlet>
    </main>
  `,
  styleUrls: ['./app.css']
})
export class App { }