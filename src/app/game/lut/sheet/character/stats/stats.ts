import { Component, effect, input, output, signal } from '@angular/core';
import { CharacterResources, CharacterStats, UpdateCharacterField } from '../../sheet.types';
import { FormsModule } from '@angular/forms';
import { AutoFocus } from '../../auto-focus';

type StatField = Exclude<keyof UpdateCharacterField, 'name'>;
type CurrentStatField = 'actualHealth' | 'actualMana';
type MaxStatField = 'maxHealth' | 'maxMana';

const SLIDER_MAX_FIELD: Record<CurrentStatField, MaxStatField> = {
  actualHealth: 'maxHealth',
  actualMana: 'maxMana',
};

@Component({
  selector: 'app-stats',
  imports: [FormsModule, AutoFocus],
  templateUrl: './stats.html',
  styleUrl: './stats.css',
})
export class Stats {
  characterStats = input.required<CharacterStats>();
  resources = input.required<CharacterResources>();

  statUpdate = output<UpdateCharacterField>();

  editingField = signal<StatField | null>(null);
  draftValue = signal<number | null>(null);

  sliderDraft = signal<Partial<Record<CurrentStatField, number>>>({});

  constructor() {
    // Una volta che il valore reale (arrivato dal server) raggiunge il valore
    // trascinato, rimuove l'override locale: evita lo "scatto" visivo che si
    // avrebbe cancellando il draft subito al rilascio dello slider, prima che
    // la risposta della PATCH abbia aggiornato characterStats().
    effect(() => {
      const stats = this.characterStats();
      const draft = this.sliderDraft();
      const next: Partial<Record<CurrentStatField, number>> = { ...draft };
      let changed = false;

      (Object.keys(SLIDER_MAX_FIELD) as CurrentStatField[]).forEach((field) => {
        if (field in next && next[field] === stats[field]) {
          delete next[field];
          changed = true;
        }
      });

      if (changed) {
        this.sliderDraft.set(next);
      }
    });
  }

  fieldValue(field: StatField): number {
    const stats = this.characterStats();
    if (field in stats) {
      return stats[field as keyof CharacterStats];
    }
    return this.resources()[field as keyof CharacterResources];
  }

  startEdit(field: StatField) {
    this.editingField.set(field);
    this.draftValue.set(this.fieldValue(field));
  }

  confirmEdit(field: StatField) {
    if (!this.isEditing(field)) return;

    const value = this.draftValue();
    this.draftValue.set(null);
    this.editingField.set(null);

    if (value !== null && !Number.isNaN(value) && value !== this.fieldValue(field)) {
      this.statUpdate.emit({ [field]: value });
    }
  }

  isEditing(field: StatField) {
    return this.editingField() === field;
  }

  displayValue(field: CurrentStatField): number {
    return this.sliderDraft()[field] ?? this.characterStats()[field];
  }

  sliderMax(field: CurrentStatField): number {
    const stats = this.characterStats();
    return Math.max(stats[field], stats[SLIDER_MAX_FIELD[field]]);
  }

  onSliderInput(field: CurrentStatField, event: Event) {
    const value = Number((event.target as HTMLInputElement).value);
    this.sliderDraft.update((draft) => ({ ...draft, [field]: value }));
  }

  onSliderChange(field: CurrentStatField, event: Event) {
    const value = Number((event.target as HTMLInputElement).value);
    this.sliderDraft.update((draft) => ({ ...draft, [field]: value }));

    if (value !== this.characterStats()[field]) {
      this.statUpdate.emit({ [field]: value });
    }
  }
}
