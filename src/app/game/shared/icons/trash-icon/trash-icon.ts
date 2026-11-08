import { Component, input } from '@angular/core';

@Component({
  selector: 'app-trash-icon',
  imports: [],
  templateUrl: './trash-icon.html',
  styleUrl: './trash-icon.css',
})
export class TrashIcon {
  /** Sizing/shrink utility classes, e.g. `w-5 h-5 shrink-0`. */
  sizeClass = input('');
}
