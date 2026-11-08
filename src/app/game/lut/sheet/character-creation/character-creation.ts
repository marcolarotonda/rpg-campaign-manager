import { Component, computed, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoFocus } from '@game/shared/auto-focus';
import {
  ClassOption,
  CreateCharacterBody,
  RaceOption,
  Step,
} from '@game/lut/sheet/character-creation/character-creation.types';
import { RaceCard } from './race-card/race-card';
import { ClassCard } from './class-card/class-card';
import { OrnateBox } from '@game/shared/ornate-box/ornate-box';
import { StepFooter } from '@game/shared/step-footer/step-footer';
import { gameConfig } from '@game/game.config';

@Component({
  selector: 'app-character-creation',
  imports: [FormsModule, AutoFocus, RaceCard, ClassCard, OrnateBox, StepFooter],
  templateUrl: './character-creation.html',
  styleUrl: './character-creation.css',
})
export class CharacterCreation {
  readonly gameConfig = gameConfig;
  races = input.required<RaceOption[] | null>();
  classes = input.required<ClassOption[] | null>();
  isLoadingData = input(false);
  isCreating = input(false);
  errorMessage = input('');

  characterCreate = output<CreateCharacterBody>();

  step = signal<Step>('race');
  selectedRaceId = signal<number | null>(null);
  selectedClassId = signal<number | null>(null);
  name = signal('');

  selectedRace = computed(
    () => this.races()?.find((race) => race.id === this.selectedRaceId()) ?? null,
  );
  selectedClass = computed(
    () => this.classes()?.find((cls) => cls.id === this.selectedClassId()) ?? null,
  );

  canSubmit = computed(
    () =>
      this.name().trim() !== '' &&
      this.selectedRaceId() !== null &&
      this.selectedClassId() !== null,
  );

  selectRace(id: number) {
    this.selectedRaceId.set(id);
  }

  selectClass(id: number) {
    this.selectedClassId.set(id);
  }

  goToStep(step: Step) {
    this.step.set(step);
  }

  confirmRace() {
    if (this.selectedRaceId() === null) return;
    this.step.set('class');
  }

  confirmClass() {
    if (this.selectedClassId() === null) return;
    this.step.set('name');
  }

  submit() {
    if (!this.canSubmit()) return;

    this.characterCreate.emit({
      name: this.name().trim(),
      raceId: this.selectedRaceId()!,
      classId: this.selectedClassId()!,
    });
  }
}
