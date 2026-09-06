import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../auth/auth.service';
import { gameConfig } from '@game/game.config';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  private authService = inject(AuthService);
  private router = inject(Router);
  readonly gameConfig = gameConfig;

  collapsed = signal(false);

  onLogout() {
    this.authService.logout().subscribe(() => this.router.navigate(['/login']));
  }
}
