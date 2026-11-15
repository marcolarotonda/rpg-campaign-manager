import { Injectable, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { gameConfig } from '@game/game.config';

/**
 * Angular's default strategy only touches the title when the route defines one,
 * so a route without `title` keeps the previous page's title. Fall back to the game title.
 */
@Injectable()
export class AppTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    this.title.setTitle(this.buildTitle(snapshot) ?? gameConfig.title);
  }
}
