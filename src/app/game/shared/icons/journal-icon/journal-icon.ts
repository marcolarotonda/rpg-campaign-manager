import { Component, input } from '@angular/core';

/** The personal journal: a bound notebook closed by a strap. */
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
