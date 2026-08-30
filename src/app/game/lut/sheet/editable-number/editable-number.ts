import { Component, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoFocus } from '../auto-focus';

@Component({
  selector: 'app-editable-number',
  imports: [FormsModule, AutoFocus],
  templateUrl: './editable-number.html',
  styleUrl: './editable-number.css',
})
export class EditableNumber {
  value = input.required<number>();
  /**
   * Value the draft is seeded from and compared against on confirm, for when it differs from the
   * displayed `value` (e.g. a slider-dragged value shown locally before the server confirms it).
   * Defaults to `value`.
   */
  editSeed = input<number | null>(null);
  /** Utility classes for size/weight, applied to both the input and the span so toggling edit mode doesn't shift the layout. */
  valueClass = input('');

  valueUpdate = output<number>();

  isEditing = signal(false);
  draftValue = signal<number | null>(null);

  startEdit() {
    this.draftValue.set(this.editSeed() ?? this.value());
    this.isEditing.set(true);
  }

  confirmEdit() {
    if (!this.isEditing()) return;

    const value = this.draftValue();
    const previousValue = this.editSeed() ?? this.value();
    this.draftValue.set(null);
    this.isEditing.set(false);

    if (value !== null && !Number.isNaN(value) && value !== previousValue) {
      this.valueUpdate.emit(value);
    }
  }
}
