import { Component, input } from '@angular/core';

@Component({
  selector: 'app-armor-icon',
  imports: [],
  templateUrl: './armor-icon.html',
  styleUrl: './armor-icon.css',
})
export class ArmorIcon {
  /** Sizing/shrink utility classes, e.g. `w-5 h-5 shrink-0`. */
  sizeClass = input('');
}
