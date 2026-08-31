import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from './sidebar/sidebar';

@Component({
  selector: 'app-game-layout',
  imports: [RouterOutlet, Sidebar],
  templateUrl: './game-layout.html',
  styleUrl: './game-layout.css',
})
export class GameLayout {}
