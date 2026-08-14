import { Component, input, output, signal } from '@angular/core';
import { CharacterStats } from '../../sheet.types';
import { FormsModule } from '@angular/forms';
import { AutoFocus } from '../../auto-focus';

type StatField = keyof CharacterStats;

@Component({
  selector: 'app-stats',
  imports: [FormsModule, AutoFocus],
  templateUrl: './stats.html',
  styleUrl: './stats.css',
})
export class Stats {
  characterStats = input.required<CharacterStats>();

  statUpdate = output<Partial<CharacterStats>>();

  editingField = signal<StatField | null>(null);
  draftValue = signal<number | null>(null);

  startEdit(field: StatField) {
    this.editingField.set(field);
    this.draftValue.set(this.characterStats()[field]);
  }

  confirmEdit(field: StatField) {
    if (!this.isEditing(field)) return;

    const value = this.draftValue();
    this.draftValue.set(null);
    this.editingField.set(null);

    if (value !== null && !Number.isNaN(value) && value !== this.characterStats()[field]) {
      this.statUpdate.emit({ [field]: value });
    }
  }

  isEditing(field: StatField) {
    return this.editingField() === field;
  }
}
