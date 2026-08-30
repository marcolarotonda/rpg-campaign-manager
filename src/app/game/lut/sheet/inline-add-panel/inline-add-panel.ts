import { Component, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-inline-add-panel',
  imports: [],
  templateUrl: './inline-add-panel.html',
  styleUrl: './inline-add-panel.css',
})
export class InlineAddPanel {
  /** Label of the closed-state trigger button, e.g. "+ Aggiungi oggetto". */
  toggleLabel = input.required<string>();
  /** Optional heading shown above the projected content once open. */
  panelTitle = input<string | null>(null);
  /** Label of the confirm button; omit to show only "Annulla" (e.g. when confirming happens via projected content). */
  confirmLabel = input<string | null>(null);
  confirmDisabled = input(false);

  /** Fired when the panel transitions from closed to open. */
  opened = output<void>();
  confirmed = output<void>();

  isOpen = signal(false);

  open() {
    this.isOpen.set(true);
    this.opened.emit();
  }

  close() {
    this.isOpen.set(false);
  }
}
