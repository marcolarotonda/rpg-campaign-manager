import { Component, effect, input, output, signal } from '@angular/core';
import { EditableNumber } from '@game/shared/editable-number/editable-number';
import { Tooltip } from '@game/shared/tooltip';

@Component({
  selector: 'app-gauge-stat',
  imports: [Tooltip, EditableNumber],
  templateUrl: './gauge-stat.html',
  styleUrl: './gauge-stat.css',
})
export class GaugeStat {
  label = input.required<string>();
  current = input.required<number>();
  max = input.required<number>();
  rangeColorClass = input.required<string>();
  /** Width of the label column: each game aligns it with the other rows of its box. */
  labelClass = input.required<string>();
  /** Dotted underline under the editable numbers (see EditableNumber). */
  showAffordance = input(true);
  /** Lowest value accepted when typing current or max; no limit by default. */
  min = input<number | null>(null);
  /** False for a max computed elsewhere: shown, not editable. */
  maxEditable = input(true);
  /** How a max that is not editable is computed, shown on hover. */
  maxTitle = input<string | null>(null);
  /** True when the current value cannot exceed the max: typing it stops at the max. */
  capCurrent = input(false);

  currentUpdate = output<number>();
  maxUpdate = output<number>();

  sliderDraft = signal<number | null>(null);

  constructor() {
    // Una volta che il valore reale (arrivato dal server) raggiunge il valore
    // trascinato, rimuove l'override locale: evita lo "scatto" visivo che si
    // avrebbe cancellando il draft subito al rilascio dello slider, prima che
    // la risposta della PATCH abbia aggiornato current().
    effect(() => {
      if (this.sliderDraft() === this.current()) {
        this.sliderDraft.set(null);
      }
    });
  }

  displayValue(): number {
    return this.sliderDraft() ?? this.current();
  }

  sliderMax(): number {
    return Math.max(this.current(), this.max());
  }

  onSliderInput(event: Event) {
    const value = Number((event.target as HTMLInputElement).value);
    this.sliderDraft.set(value);
  }

  onSliderChange(event: Event) {
    const value = Number((event.target as HTMLInputElement).value);
    this.sliderDraft.set(value);

    if (value !== this.current()) {
      this.currentUpdate.emit(value);
    }
  }
}
