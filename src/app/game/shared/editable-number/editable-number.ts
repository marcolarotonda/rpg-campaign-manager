import { Component, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoFocus } from '@game/shared/auto-focus';

@Component({
  selector: 'app-editable-number',
  imports: [FormsModule, AutoFocus],
  templateUrl: './editable-number.html',
  styleUrl: './editable-number.css',
})
export class EditableNumber {
  value = input.required<number | null>();
  /**
   * Value the draft is seeded from and compared against on confirm, for when it differs from the
   * displayed `value` (e.g. a slider-dragged value shown locally before the server confirms it).
   * Defaults to `value`.
   */
  editSeed = input<number | null>(null);
  /** Utility classes for size/weight, applied to both the input and the span so toggling edit mode doesn't shift the layout. */
  valueClass = input('');
  /** Extra utility classes applied only to the input, for a skin that differs from the plain span (e.g. a boxed daisyUI input). */
  inputClass = input('');
  /** Text shown instead of the raw `value` when not editing, e.g. a formatted "+3". */
  displayValue = input<string | number | null>(null);
  /** Bare dotted-underline input skin; some tables use their own input styling instead (see `inputClass`). */
  showAffordance = input(true);
  /** Rejects a confirmed edit below this value, e.g. a quantity that must stay positive. */
  min = input<number | null>(null);
  /** Highest value: the input arrows stop there and a higher typed value is lowered to it. */
  max = input<number | null>(null);

  valueUpdate = output<number>();

  isEditing = signal(false);
  draftValue = signal<number | null>(null);

  startEdit() {
    this.draftValue.set(this.editSeed() ?? this.value());
    this.isEditing.set(true);
  }

  confirmEdit() {
    if (!this.isEditing()) return;

    const max = this.max();
    const draft = this.draftValue();
    const value = draft !== null && max !== null && draft > max ? max : draft;
    const previousValue = this.editSeed() ?? this.value();
    this.draftValue.set(null);
    this.isEditing.set(false);

    const min = this.min();
    if (
      value !== null &&
      !Number.isNaN(value) &&
      value !== previousValue &&
      (min === null || value >= min)
    ) {
      this.valueUpdate.emit(value);
    }
  }
}
