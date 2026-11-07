import { Component, computed, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { gameConfig } from '@game/game.config';
import { AutoFocus } from '@game/warhammer/sheet/auto-focus';
import {
  CareerOption,
  ClassOption,
  CreateCharacterBody,
  RaceOption,
  Step,
} from '@game/warhammer/sheet/character-creation/character-creation.types';
import { OrnateBox } from '@game/warhammer/sheet/ornate-box/ornate-box';
import { CareerDetails } from './career-details/career-details';
import { ClassCard } from './class-card/class-card';
import { RaceCard } from './race-card/race-card';
import { StepFooter } from './step-footer/step-footer';

@Component({
  selector: 'app-character-creation',
  imports: [FormsModule, AutoFocus, OrnateBox, RaceCard, ClassCard, CareerDetails, StepFooter],
  templateUrl: './character-creation.html',
  styleUrl: './character-creation.css',
})
export class CharacterCreation {
  readonly gameConfig = gameConfig;
  races = input.required<RaceOption[] | null>();
  classes = input.required<ClassOption[] | null>();
  /** Details of the selected career, loaded by the parent on careerRequest. */
  career = input<CareerOption | null>(null);
  isLoadingData = input(false);
  isLoadingCareer = input(false);
  isCreating = input(false);
  errorMessage = input('');

  careerRequest = output<number>();
  characterCreate = output<CreateCharacterBody>();

  readonly steps: { id: Step; label: string }[] = [
    { id: 'race', label: '1. Razza' },
    { id: 'class', label: '2. Classe' },
    { id: 'career', label: '3. Carriera' },
    { id: 'name', label: '4. Nome' },
  ];

  step = signal<Step>('race');
  selectedRaceId = signal<number | null>(null);
  selectedClassId = signal<number | null>(null);
  selectedCareerId = signal<number | null>(null);
  name = signal('');

  selectedRace = computed(
    () => this.races()?.find((race) => race.id === this.selectedRaceId()) ?? null,
  );
  selectedClass = computed(
    () => this.classes()?.find((cls) => cls.id === this.selectedClassId()) ?? null,
  );
  /** The loaded details, only once they match the selected career. */
  selectedCareer = computed(() => {
    const career = this.career();
    return career && career.id === this.selectedCareerId() ? career : null;
  });

  canSubmit = computed(
    () =>
      this.name().trim() !== '' &&
      this.selectedRaceId() !== null &&
      this.selectedCareerId() !== null,
  );

  selectRace(id: number) {
    this.selectedRaceId.set(id);
  }

  selectClass(id: number) {
    if (this.selectedClassId() !== id) {
      this.selectedCareerId.set(null);
    }
    this.selectedClassId.set(id);
  }

  selectCareer(id: number) {
    this.selectedCareerId.set(id);
    if (this.career()?.id !== id) {
      this.careerRequest.emit(id);
    }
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
    this.step.set('career');
  }

  confirmCareer() {
    if (this.selectedCareer() === null) return;
    this.step.set('name');
  }

  submit() {
    if (!this.canSubmit()) return;

    this.characterCreate.emit({
      name: this.name().trim(),
      raceId: this.selectedRaceId()!,
      careerId: this.selectedCareerId()!,
    });
  }
}
