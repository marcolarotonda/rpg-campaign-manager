import { Component, computed, input, output } from '@angular/core';
import { ClassOption } from '@game/warhammer/sheet/character-creation/character-creation.types';
import { OrnateBox } from '@game/warhammer/sheet/ornate-box/ornate-box';

@Component({
  selector: 'app-class-card',
  imports: [OrnateBox],
  templateUrl: './class-card.html',
  styleUrl: './class-card.css',
})
export class ClassCard {
  classOption = input.required<ClassOption>();
  selected = input(false);

  cardSelect = output<number>();

  careers = computed(() =>
    this.classOption()
      .careers.map((career) => career.name)
      .join(', '),
  );
}
