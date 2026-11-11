import { Component, input } from '@angular/core';

/** Fato: a crescent moon. */
@Component({
  selector: 'app-fate-icon',
  imports: [],
  templateUrl: './fate-icon.html',
  styleUrl: './fate-icon.css',
})
export class FateIcon {
  /** Sizing/shrink utility classes, e.g. `w-5 h-5 shrink-0`. */
  sizeClass = input('');
}
