import { Component, effect, input, output, signal } from '@angular/core';
import { EditableNumber } from '@game/lut/sheet/editable-number/editable-number';

@Component({
  selector: 'app-gauge-stat',
  imports: [EditableNumber],
  templateUrl: './gauge-stat.html',
  styleUrl: './gauge-stat.css',
})
export class GaugeStat {
  label = input.required<string>();
  current = input.required<number>();
  max = input.required<number>();
  rangeColorClass = input.required<string>();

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
