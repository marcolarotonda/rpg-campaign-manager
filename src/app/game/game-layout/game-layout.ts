import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DiceSidebar } from './dice-sidebar/dice-sidebar';
import { Sidebar } from './sidebar/sidebar';

@Component({
  selector: 'app-game-layout',
  imports: [RouterOutlet, Sidebar, DiceSidebar],
  templateUrl: './game-layout.html',
  styleUrl: './game-layout.css',
})
export class GameLayout {}
