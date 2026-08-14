import { Component, input } from '@angular/core';
import { CharacterHeader } from '../../sheet.types';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  characterHeader = input.required<CharacterHeader>();
}
