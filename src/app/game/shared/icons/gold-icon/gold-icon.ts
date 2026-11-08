import { Component, input } from '@angular/core';

@Component({
  selector: 'app-gold-icon',
  imports: [],
  templateUrl: './gold-icon.html',
  styleUrl: './gold-icon.css',
})
export class GoldIcon {
  /** Sizing/shrink utility classes, e.g. `w-5 h-5 shrink-0`. */
  sizeClass = input('');
}
