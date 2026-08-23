import { Component, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoFocus } from '@game/lut/sheet/auto-focus';
import { CharacterResources } from '@game/lut/sheet/sheet.types';

type ResourceField = keyof CharacterResources;
@Component({
  selector: 'app-resource',
  imports: [FormsModule, AutoFocus],
  templateUrl: './resource.html',
  styleUrl: './resource.css',
})
export class Resource {
  text = input.required<string>();
  resourceType = input.required<ResourceField>();
  value = input.required<number>();

  editingField = signal<ResourceField | null>(null);
  draftValue = signal<number | null>(null);
  resourceUpdate = output<Partial<CharacterResources>>();

  startEdit(field: ResourceField) {
    this.editingField.set(field);
    this.draftValue.set(this.value());
  }

  confirmEdit(field: ResourceField) {
    if (!this.isEditing(field)) return;

    const value = this.draftValue();
    this.draftValue.set(null);
    this.editingField.set(null);

    if (value !== null && !Number.isNaN(value) && value !== this.value()) {
      this.resourceUpdate.emit({ [field]: value });
    }
  }

  isEditing(field: ResourceField) {
    return this.editingField() === field;
  }
}
