import { Component, input } from '@angular/core';

/** Movimento: a boot. */
@Component({
  selector: 'app-movement-icon',
  imports: [],
  templateUrl: './movement-icon.html',
  styleUrl: './movement-icon.css',
})
export class MovementIcon {
  /** Sizing/shrink utility classes, e.g. `w-5 h-5 shrink-0`. */
  sizeClass = input('');
}
