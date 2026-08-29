import { Component, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoFocus } from '@game/lut/sheet/auto-focus';

@Component({
  selector: 'app-number-stat',
  imports: [FormsModule, AutoFocus],
  templateUrl: './number-stat.html',
  styleUrl: './number-stat.css',
})
export class NumberStat {
  label = input.required<string>();
  value = input.required<number>();

  valueUpdate = output<number>();

  isEditing = signal(false);
  draftValue = signal<number | null>(null);

  startEdit() {
    this.isEditing.set(true);
    this.draftValue.set(this.value());
  }

  confirmEdit() {
    if (!this.isEditing()) return;

    const value = this.draftValue();
    this.draftValue.set(null);
    this.isEditing.set(false);

    if (value !== null && !Number.isNaN(value) && value !== this.value()) {
      this.valueUpdate.emit(value);
    }
  }
}
