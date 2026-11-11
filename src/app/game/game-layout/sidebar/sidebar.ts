import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../auth/auth.service';
import { gameConfig } from '@game/game.config';
import { UsersService } from '@game/users/users.service';
import { SheetIcon } from '@game/shared/icons/sheet-icon/sheet-icon';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive, SheetIcon],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  private authService = inject(AuthService);
  private usersService = inject(UsersService);
  private router = inject(Router);
  readonly gameConfig = gameConfig;

  collapsed = signal(false);
  isPlayer = computed(() => this.usersService.hasRole('player'));

  onLogout() {
    this.authService.logout().subscribe(() => this.router.navigate(['/login']));
  }
}
