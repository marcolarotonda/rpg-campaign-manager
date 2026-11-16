import { Component, input } from '@angular/core';

/** The shared map: a location pin standing on a folded map laid on the table. */
@Component({
  selector: 'app-map-icon',
  imports: [],
  templateUrl: './map-icon.html',
  styleUrl: './map-icon.css',
})
export class MapIcon {
  /** Sizing/shrink utility classes, e.g. `w-5 h-5 shrink-0`. */
  sizeClass = input('');
}
