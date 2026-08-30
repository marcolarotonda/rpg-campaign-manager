import { Component, input } from '@angular/core';

@Component({
  selector: 'app-mana-icon',
  imports: [],
  templateUrl: './mana-icon.html',
  styleUrl: './mana-icon.css',
})
export class ManaIcon {
  /** Sizing/shrink utility classes, e.g. `w-5 h-5 shrink-0`. */
  sizeClass = input('');
}
