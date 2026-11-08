import { booleanAttribute, Component, computed, input, model, output } from '@angular/core';

@Component({
  selector: 'app-ornate-box',
  imports: [],
  templateUrl: './ornate-box.html',
  styleUrl: './ornate-box.css',
})
export class OrnateBox {
  /** Renders as a clickable element with hover/selected styling instead of a plain container. */
  interactive = input(false, { transform: booleanAttribute });
  selected = input(false, { transform: booleanAttribute });
  /** Extra utility classes (padding, sizing, ...) applied on top of the box's own look. */
  boxClass = input('');
  /**
   * Lets the user fold/unfold the box by clicking its title: the element marked with the
   * `boxTitle` attribute stays visible, the rest of the projected content is hidden.
   */
  collapsible = input(false, { transform: booleanAttribute });
  collapsed = model(false);

  boxClick = output<void>();

  isCollapsed = computed(() => this.collapsible() && this.collapsed());

  containerClass = computed(() => {
    // a folded box shrinks to its title, whatever min-height boxClass asks for
    const collapsedClass = this.isCollapsed() ? 'min-h-0!' : '';

    if (!this.interactive()) {
      return `border-primary ${this.boxClass()} ${collapsedClass}`;
    }

    const stateClass = this.selected()
      ? 'border-success bg-success/5'
      : 'border-primary hover:bg-primary/5';
    return `text-left w-full cursor-pointer transition-colors ${stateClass} ${this.boxClass()} ${collapsedClass}`;
  });

  onActivate(event?: Event) {
    if (!this.interactive()) return;
    event?.preventDefault();
    this.boxClick.emit();
  }

  toggle(event?: Event) {
    if (!this.collapsible()) return;
    event?.preventDefault();
    this.collapsed.update((collapsed) => !collapsed);
  }
}
