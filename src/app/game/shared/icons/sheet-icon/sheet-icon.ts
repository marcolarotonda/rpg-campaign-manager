import { Component, input } from '@angular/core';

/** The character sheet: a sheet with a quill. */
@Component({
  selector: 'app-sheet-icon',
  imports: [],
  templateUrl: './sheet-icon.html',
  styleUrl: './sheet-icon.css',
})
export class SheetIcon {
  /** Sizing/shrink utility classes, e.g. `w-5 h-5 shrink-0`. */
  sizeClass = input('');
}
