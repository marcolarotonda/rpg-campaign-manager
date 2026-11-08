import { Component, input } from '@angular/core';

@Component({
  selector: 'app-health-icon',
  imports: [],
  templateUrl: './health-icon.html',
  styleUrl: './health-icon.css',
})
export class HealthIcon {
  /** Sizing/shrink utility classes, e.g. `w-5 h-5 shrink-0`. */
  sizeClass = input('');
}
