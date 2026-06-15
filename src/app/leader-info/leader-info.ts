import { Component, Input } from '@angular/core';
import { GymLeader } from '../models/gym-leader.model';

@Component({
  selector: 'app-leader-info',
  standalone: true,
  templateUrl: './leader-info.html',
  styleUrls: ['./leader-info.css'],
  host: {
    'style': 'display: contents'
  }
})
export class LeaderInfo {

  @Input({ required: true }) leader!: GymLeader;

  showMonologue = false;

  toggleMonologue() {
    this.showMonologue = !this.showMonologue;
  }
}