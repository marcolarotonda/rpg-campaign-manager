import { Component, input } from '@angular/core';

@Component({
  selector: 'app-exp-icon',
  imports: [],
  templateUrl: './exp-icon.html',
  styleUrl: './exp-icon.css',
})
export class ExpIcon {
  /** Sizing/shrink utility classes, e.g. `w-5 h-5 shrink-0`. */
  sizeClass = input('');
}
