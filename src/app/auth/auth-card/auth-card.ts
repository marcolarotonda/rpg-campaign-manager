import { Component, input } from '@angular/core';

@Component({
  selector: 'app-auth-card',
  imports: [],
  templateUrl: './auth-card.html',
  styleUrl: './auth-card.css',
})
export class AuthCard {
  title = input<string>();
  subtitle = input<string>();
  /** Extra utility classes applied to the card-body, e.g. "text-center" for status pages. */
  bodyClass = input('');
}
