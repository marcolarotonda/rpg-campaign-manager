import { Component, input } from '@angular/core';
import { CharacterStats } from '../../sheet.types';

@Component({
  selector: 'app-stats',
  imports: [],
  templateUrl: './stats.html',
  styleUrl: './stats.css',
})
export class Stats {
  characterStats = input.required<CharacterStats>();
}
