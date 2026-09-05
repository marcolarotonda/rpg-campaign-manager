import { Component, output } from '@angular/core';
import { InitiativeItem } from '../initiative.types';

@Component({
  selector: 'app-initiative-add',
  imports: [],
  templateUrl: './initiative-add.html',
  styleUrl: './initiative-add.css',
})
export class InitiativeAdd {
  added = output<InitiativeItem[]>();
}
