import { Component, input } from '@angular/core';

/** Resilienza: an anchor, steadfastness of the spirit (not physical defence). */
@Component({
  selector: 'app-resilience-icon',
  imports: [],
  templateUrl: './resilience-icon.html',
  styleUrl: './resilience-icon.css',
})
export class ResilienceIcon {
  /** Sizing/shrink utility classes, e.g. `w-5 h-5 shrink-0`. */
  sizeClass = input('');
}
