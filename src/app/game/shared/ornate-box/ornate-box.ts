import { booleanAttribute, Component, computed, input, output } from '@angular/core';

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

  boxClick = output<void>();

  containerClass = computed(() => {
    if (!this.interactive()) {
      return `border-primary ${this.boxClass()}`;
    }

    const stateClass = this.selected()
      ? 'border-success bg-success/5'
      : 'border-primary hover:bg-primary/5';
    return `text-left w-full cursor-pointer transition-colors ${stateClass} ${this.boxClass()}`;
  });

  onActivate(event?: Event) {
    if (!this.interactive()) return;
    event?.preventDefault();
    this.boxClick.emit();
  }
}
