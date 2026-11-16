import { Component, input } from '@angular/core';

/** The personal journal: a closed notebook with a title label and a bookmark ribbon. */
@Component({
  selector: 'app-journal-icon',
  imports: [],
  templateUrl: './journal-icon.html',
  styleUrl: './journal-icon.css',
})
export class JournalIcon {
  /** Sizing/shrink utility classes, e.g. `w-5 h-5 shrink-0`. */
  sizeClass = input('');
}
