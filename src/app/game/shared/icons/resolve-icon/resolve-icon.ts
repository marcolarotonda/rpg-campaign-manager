import { Component, input } from '@angular/core';

/** Risolutezza: a planted banner, holding one's ground (morale, not aggression). */
@Component({
  selector: 'app-resolve-icon',
  imports: [],
  templateUrl: './resolve-icon.html',
  styleUrl: './resolve-icon.css',
})
export class ResolveIcon {
  /** Sizing/shrink utility classes, e.g. `w-5 h-5 shrink-0`. */
  sizeClass = input('');
}
