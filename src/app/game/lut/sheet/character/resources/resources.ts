import { Component, input } from '@angular/core';
import { CharacterResources } from '../../sheet.types';

@Component({
  selector: 'app-resources',
  imports: [],
  templateUrl: './resources.html',
  styleUrl: './resources.css',
})
export class Resources {
  resources = input.required<CharacterResources>();
}
