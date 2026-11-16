import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthCard } from '../../../auth/auth-card/auth-card';
import { StatusAlert } from '../../../auth/status-alert/status-alert';
import { gameConfig } from '@game/game.config';
import { UsersService } from '../users.service';
import { GameRole } from '../users.types';

/** First access to the game: the user chooses whether they play a character or run the game. */
@Component({
  selector: 'app-welcome',
  imports: [AuthCard, StatusAlert],
  templateUrl: './welcome.html',
})
export class Welcome {
  private usersService = inject(UsersService);
  private router = inject(Router);

  readonly gameTitle = gameConfig.title;
  /** Role being registered, null when idle. */
  readonly submitting = signal<GameRole | null>(null);
  readonly errorMessage = signal<string | null>(null);

  choose(role: GameRole) {
    this.submitting.set(role);
    this.errorMessage.set(null);

    this.usersService.register(role).subscribe({
      // a new player has no character yet: the sheet opens on character creation
      next: () => this.router.navigate([role === 'player' ? '/game/sheet' : '/game/initiative']),
      error: () => {
        this.submitting.set(null);
        this.errorMessage.set('Impossibile completare la registrazione. Riprova più tardi.');
      },
    });
  }
}
