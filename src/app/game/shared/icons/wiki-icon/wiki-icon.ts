import { Component, input } from '@angular/core';

/** The game wiki: an antique globe on its stand, a nod to Wikipedia. */
@Component({
  selector: 'app-wiki-icon',
  imports: [],
  templateUrl: './wiki-icon.html',
  styleUrl: './wiki-icon.css',
})
export class WikiIcon {
  /** Sizing/shrink utility classes, e.g. `w-5 h-5 shrink-0`. */
  sizeClass = input('');
}
