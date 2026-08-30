import { Component, input, output } from '@angular/core';
import { EditableNumber } from '@game/lut/sheet/editable-number/editable-number';

@Component({
  selector: 'app-number-stat',
  imports: [EditableNumber],
  templateUrl: './number-stat.html',
  styleUrl: './number-stat.css',
})
export class NumberStat {
  label = input.required<string>();
  value = input.required<number>();

  valueUpdate = output<number>();
}
