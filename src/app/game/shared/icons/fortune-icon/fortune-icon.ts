import { Component, input } from '@angular/core';

/** Fortuna: a four-leaf clover with heart-shaped leaves. */
@Component({
  selector: 'app-fortune-icon',
  imports: [],
  templateUrl: './fortune-icon.html',
  styleUrl: './fortune-icon.css',
})
export class FortuneIcon {
  /** Sizing/shrink utility classes, e.g. `w-5 h-5 shrink-0`. */
  sizeClass = input('');
}
