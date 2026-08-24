import { Component, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoFocus } from '@game/lut/sheet/auto-focus';
import { CharacteristicValue, UpdateCharacteristicValueBody } from '@game/lut/sheet/sheet.types';

type NumericCharacteristicValueField = keyof Pick<CharacteristicValue, 'dices' | 'modifier'>;

@Component({
  selector: 'li[app-characteristic]',
  imports: [AutoFocus, FormsModule],
  templateUrl: './characteristic.html',
  styleUrl: './characteristic.css',
})
export class Characteristic {
  characteristicValue = input.required<CharacteristicValue>();

  characteristicValueUpdate = output<UpdateCharacteristicValueBody>();

  diceCount(cv: CharacteristicValue) {
    return cv.dices;
  }

  formatModifier(modifier: number) {
    return modifier > 0 ? `+${modifier}` : `${modifier}`;
  }

  editingField = signal<NumericCharacteristicValueField | null>(null);
  draftValue = signal<number | null>(null);

  startEdit(field: NumericCharacteristicValueField) {
    this.editingField.set(field);
    this.draftValue.set(this.characteristicValue()[field]);
  }

  confirmEdit(field: NumericCharacteristicValueField) {
    if (!this.isEditing(field)) return;

    const value = this.draftValue();
    this.draftValue.set(null);
    this.editingField.set(null);

    if (value !== null && !Number.isNaN(value) && value !== this.characteristicValue()[field]) {
      this.characteristicValueUpdate.emit({
        characteristicId: this.characteristicValue().characteristicId,
        [field]: value,
      });
    }
  }

  isEditing(field: NumericCharacteristicValueField) {
    return this.editingField() === field;
  }

  toggleMerit() {
    this.characteristicValueUpdate.emit({
      characteristicId: this.characteristicValue().characteristicId,
      merit: !this.characteristicValue().merit,
    });
  }
}
