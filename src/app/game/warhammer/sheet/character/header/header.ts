import { Component, input } from '@angular/core';
import { OrnateBox } from '@game/shared/ornate-box/ornate-box';
import { Character } from '@game/warhammer/sheet/sheet.types';

@Component({
  selector: 'app-header',
  imports: [OrnateBox],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  character = input.required<Character>();
}
