import { Component, computed, input } from '@angular/core';

export type CoinMetal = 'gold' | 'silver' | 'bronze';

const FILL_CLASS: Record<CoinMetal, string> = {
  // the same color as the gold icon
  gold: 'fill-warning',
  silver: 'fill-zinc-300',
  bronze: 'fill-orange-700',
};

/** A coin like the gold icon, in the metal of its denomination. */
@Component({
  selector: 'app-coin-icon',
  imports: [],
  templateUrl: './coin-icon.html',
  styleUrl: './coin-icon.css',
})
export class CoinIcon {
  metal = input.required<CoinMetal>();
  /** Sizing/shrink utility classes, e.g. `w-5 h-5 shrink-0`. */
  sizeClass = input('');

  fillClass = computed(() => FILL_CLASS[this.metal()]);
}
