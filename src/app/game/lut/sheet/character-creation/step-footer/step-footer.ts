import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-step-footer',
  imports: [],
  templateUrl: './step-footer.html',
  styleUrl: './step-footer.css',
})
export class StepFooter {
  /** Omit to hide the back button (first step), aligning the continue button to the end. */
  backLabel = input<string | null>(null);
  backDisabled = input(false);

  continueLabel = input.required<string>();
  continueDisabled = input(false);
  continueLoading = input(false);

  back = output<void>();
  continue = output<void>();
}
