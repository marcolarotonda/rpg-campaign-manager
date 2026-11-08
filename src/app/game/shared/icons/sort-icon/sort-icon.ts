import { Component, input } from '@angular/core';
import { SortIconDirection } from './sort-icon.types';

@Component({
  selector: 'app-sort-icon',
  imports: [],
  templateUrl: './sort-icon.html',
  styleUrl: './sort-icon.css',
})
export class SortIcon {
  direction = input<SortIconDirection>(null);
  /** Sizing/shrink utility classes, e.g. `w-4 h-4 shrink-0`. */
  sizeClass = input('');
}
