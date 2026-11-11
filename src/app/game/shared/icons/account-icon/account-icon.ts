import { Component, input } from '@angular/core';

/**
 * A user in a circle: the former icon of the character sheet, kept for the account's personal
 * area (not used yet).
 */
@Component({
  selector: 'app-account-icon',
  imports: [],
  templateUrl: './account-icon.html',
  styleUrl: './account-icon.css',
})
export class AccountIcon {
  /** Sizing/shrink utility classes, e.g. `w-5 h-5 shrink-0`. */
  sizeClass = input('');
}
