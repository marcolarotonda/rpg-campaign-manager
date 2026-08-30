import { Component, input } from '@angular/core';

@Component({
  selector: 'app-status-alert',
  imports: [],
  templateUrl: './status-alert.html',
  styleUrl: './status-alert.css',
})
export class StatusAlert {
  type = input.required<'success' | 'error'>();
  message = input.required<string | null>();
  /** Extra utility classes for spacing/sizing, merged with the alert-<type> class. */
  alertClass = input('mt-4');
}
