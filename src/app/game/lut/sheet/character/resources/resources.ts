import { Component, input, output } from '@angular/core';
import { CharacterResources } from '../../sheet.types';
import { Resource } from './resource/resource';

@Component({
  selector: 'app-resources',
  imports: [Resource],
  templateUrl: './resources.html',
  styleUrl: './resources.css',
})
export class Resources {
  resources = input.required<CharacterResources>();

  resourceUpdate = output<Partial<CharacterResources>>();

  onResourceUpdate(update: Partial<CharacterResources>) {
    this.resourceUpdate.emit(update);
  }
}
