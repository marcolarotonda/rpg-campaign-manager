import {
  booleanAttribute,
  Component,
  ElementRef,
  inject,
  input,
  output,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-inline-add-panel',
  imports: [],
  templateUrl: './inline-add-panel.html',
  styleUrl: './inline-add-panel.css',
  host: {
    '(document:pointerdown)': 'onDocumentPointerDown($event)',
  },
})
export class InlineAddPanel {
  /** Label of the closed-state trigger button, e.g. "+ Aggiungi oggetto". */
  toggleLabel = input.required<string>();
  /** Optional heading shown above the projected content once open. */
  panelTitle = input<string | null>(null);
  /** Label of the confirm button; omit to show only "Annulla" (e.g. when confirming happens via projected content). */
  confirmLabel = input<string | null>(null);
  confirmDisabled = input(false);
  /**
   * Close on a press anywhere outside the panel, as if "Annulla" was clicked. On a form it throws
   * away what was typed.
   */
  closeOnOutsideClick = input(false, { transform: booleanAttribute });
  /** Hide "Annulla" and the confirm button: the projected content has its own (e.g. a form). */
  hideActions = input(false, { transform: booleanAttribute });

  /** Fired when the panel transitions from closed to open. */
  opened = output<void>();
  confirmed = output<void>();

  isOpen = signal(false);

  private element = inject<ElementRef<HTMLElement>>(ElementRef);

  open() {
    this.isOpen.set(true);
    this.opened.emit();
  }

  close() {
    this.isOpen.set(false);
  }

  /**
   * On press, not on click: a text selection started in the filter and ended outside must not
   * close the panel. The composed path, not `contains`: the press may remove its own target.
   */
  onDocumentPointerDown(event: PointerEvent) {
    if (
      this.closeOnOutsideClick() &&
      this.isOpen() &&
      !event.composedPath().includes(this.element.nativeElement)
    ) {
      this.close();
    }
  }
}
