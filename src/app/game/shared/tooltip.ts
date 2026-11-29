import { DOCUMENT, Directive, ElementRef, OnDestroy, inject, input } from '@angular/core';

/** Gap between the element and its tooltip, and the least distance from the screen edges. */
const GAP = 6;
const EDGE = 8;

/**
 * A tooltip shown at once on hover, instead of the native `title` one, which the browser shows
 * only after a delay and never on touch screens (there a tap toggles it).
 *
 * The tooltip is appended to the body with a fixed position: no box with hidden overflow can
 * clip it. It goes above the element, or below when there is no room, and is kept on screen.
 * Styled by `.app-tooltip` in styles.css.
 */
@Directive({
  selector: '[appTooltip]',
  host: {
    '(mouseenter)': 'show()',
    '(mouseleave)': 'hide()',
    '(pointerdown)': 'onPointerDown($event)',
    '(window:scroll)': 'hide()',
    '(window:resize)': 'hide()',
    // the help cursor hints that there is something to read; a button keeps its own cursor
    '[style.cursor]': "text() && !interactive ? 'help' : null",
  },
})
export class Tooltip implements OnDestroy {
  text = input.required<string | null>({ alias: 'appTooltip' });

  private element = inject<ElementRef<HTMLElement>>(ElementRef);
  private document = inject(DOCUMENT);
  protected interactive = ['BUTTON', 'A'].includes(this.element.nativeElement.tagName);
  private tip: HTMLElement | null = null;

  show() {
    const text = this.text();
    if (!text || this.tip) {
      return;
    }
    const tip = this.document.createElement('div');
    tip.className = 'app-tooltip';
    tip.setAttribute('role', 'tooltip');
    tip.textContent = text;
    this.document.body.appendChild(tip);

    const host = this.element.nativeElement.getBoundingClientRect();
    const box = tip.getBoundingClientRect();
    const view = this.document.documentElement;
    const centered = host.left + host.width / 2 - box.width / 2;
    const left = Math.max(EDGE, Math.min(centered, view.clientWidth - box.width - EDGE));
    const above = host.top - box.height - GAP;
    const top = above >= EDGE ? above : host.bottom + GAP;
    tip.style.left = `${left}px`;
    tip.style.top = `${top}px`;
    this.tip = tip;
  }

  hide() {
    this.tip?.remove();
    this.tip = null;
  }

  /**
   * Pressing a button or link runs its action: the tooltip goes away at once. It must, as the
   * action may remove the element without destroying this directive (projected content of a panel
   * that closes), and then no mouseleave would ever hide it.
   *
   * Elsewhere, on touch there is no hover: a tap shows the tooltip, the next one hides it.
   */
  onPointerDown(event: PointerEvent) {
    if (this.interactive) {
      this.hide();
      return;
    }
    if (event.pointerType !== 'touch') {
      return;
    }
    if (this.tip) {
      this.hide();
    } else {
      this.show();
    }
  }

  ngOnDestroy() {
    this.hide();
  }
}
