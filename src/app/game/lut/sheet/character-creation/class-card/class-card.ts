import { Component, computed, input, output } from '@angular/core';
import { ClassOption } from '@game/lut/sheet/character-creation/character-creation.types';
import { SelectableCard } from '@game/lut/sheet/character-creation/selectable-card/selectable-card';

function formatModifier(value: number): string {
  return value >= 0 ? `+${value}` : `${value}`;
}

@Component({
  selector: 'app-class-card',
  imports: [SelectableCard],
  templateUrl: './class-card.html',
  styleUrl: './class-card.css',
})
export class ClassCard {
  classOption = input.required<ClassOption>();
  selected = input(false);

  cardSelect = output<number>();

  healthText = computed(() => formatModifier(this.classOption().healthModifier));
  manaText = computed(() => formatModifier(this.classOption().manaModifier));
  badges = computed(() => this.classOption().doubleDices.map((dd) => `${dd.name} 2D`));
}
