import { Component, input } from '@angular/core';

/** Money as a whole: a coin pouch (the single denominations use the coin icon). */
@Component({
  selector: 'app-purse-icon',
  imports: [],
  templateUrl: './purse-icon.html',
  styleUrl: './purse-icon.css',
})
export class PurseIcon {
  /** Sizing/shrink utility classes, e.g. `w-5 h-5 shrink-0`. */
  sizeClass = input('');
}
