import { Component, input, output, signal } from '@angular/core';
import { CharacterResources } from '../../sheet.types';
import { FormsModule } from '@angular/forms';
import { AutoFocus } from '../../auto-focus';

type ResourceField = keyof CharacterResources;

@Component({
  selector: 'app-resources',
  imports: [FormsModule, AutoFocus],
  templateUrl: './resources.html',
  styleUrl: './resources.css',
})
export class Resources {
  resources = input.required<CharacterResources>();

  resourceUpdate = output<Partial<CharacterResources>>();

  editingField = signal<ResourceField | null>(null);
  draftValue = signal<number | null>(null);

  startEdit(field: ResourceField) {
    this.editingField.set(field);
    this.draftValue.set(this.resources()[field]);
  }

  confirmEdit(field: ResourceField) {
    if (!this.isEditing(field)) return;

    const value = this.draftValue();
    this.draftValue.set(null);
    this.editingField.set(null);

    if (value !== null && !Number.isNaN(value) && value !== this.resources()[field]) {
      this.resourceUpdate.emit({ [field]: value });
    }
  }

  isEditing(field: ResourceField) {
    return this.editingField() === field;
  }
}
