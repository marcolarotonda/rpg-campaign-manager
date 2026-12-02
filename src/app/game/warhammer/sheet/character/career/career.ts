import { Component, computed, ElementRef, input, output, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ConfirmDelete } from '@game/shared/confirm-delete/confirm-delete';
import { OrnateBox } from '@game/shared/ornate-box/ornate-box';
import { CareerLevelDetails } from '@game/warhammer/sheet/character-creation/career-level/career-level';
import {
  CareerOption,
  ClassOption,
} from '@game/warhammer/sheet/character-creation/character-creation.types';
import { CareerChange, Character } from '@game/warhammer/sheet/sheet.types';

/**
 * The current career, the ones taken before, and the two ways to move on: changing level in the
 * current career (the next one by default, a lower one to undo an advance), or changing career at
 * a chosen level. Nothing is checked (level completed, experience)
 * and nothing is added: the player, or the master, decides. A career taken by mistake can be removed:
 * a previous one leaves the history, the current one undoes the change (back to the previous one).
 */
@Component({
  selector: 'app-career',
  imports: [OrnateBox, FormsModule, CareerLevelDetails, ConfirmDelete],
  templateUrl: './career.html',
  styleUrl: './career.css',
  host: {
    '(document:pointerdown)': 'onDocumentPointerDown($event)',
  },
})
export class Career {
  character = input.required<Character>();
  classes = input<ClassOption[] | null>(null);
  /** the details of the last career requested */
  careerDetails = input<CareerOption | null>(null);
  isSaving = input(false);
  errorMessage = input('');

  /** Fired when changing career: the classes are loaded on demand. */
  classesRequest = output<void>();
  /** The career whose levels are needed. */
  careerRequest = output<number>();
  careerChange = output<CareerChange>();
  /** A career to remove: from the history, or the current one to undo a change of career. */
  careerRemove = output<number>();

  mode = signal<'level' | 'change' | null>(null);
  selectedClassId = signal<number | null>(null);
  selectedCareerId = signal<number | null>(null);
  selectedLevel = signal(1);

  current = computed(() => this.character().career);
  history = computed(() => this.character().careerHistory);

  /** the current career, once its details are loaded */
  levelDetails = computed(() => this.detailsOf(this.current().id));
  /** the levels the current career can move to: every one but the current */
  otherLevels = computed(
    () => this.levelDetails()?.levels.filter((l) => l.level !== this.current().level) ?? [],
  );
  isLastLevel = computed(
    () => this.levelDetails()?.levels.every((l) => l.level <= this.current().level) ?? false,
  );

  /** the careers of the chosen class, the current one apart: moving in it is a change of level */
  careers = computed(
    () =>
      this.classes()
        ?.find((c) => c.id === this.selectedClassId())
        ?.careers.filter((c) => c.id !== this.current().id) ?? [],
  );
  changeDetails = computed(() => this.detailsOf(this.selectedCareerId()));

  canConfirm = computed(() => {
    if (this.isSaving()) return false;
    if (this.mode() === 'level') {
      return this.otherLevels().some((l) => l.level === this.selectedLevel());
    }
    return this.changeDetails() !== null;
  });

  startLevelChange() {
    this.mode.set('level');
    // an advance unless the player picks another level
    this.selectedLevel.set(this.current().level + 1);
    this.careerRequest.emit(this.current().id);
  }

  startChange() {
    this.mode.set('change');
    this.selectedClassId.set(this.current().class.id);
    this.selectedCareerId.set(null);
    this.selectedLevel.set(1);
    this.classesRequest.emit();
  }

  selectClass(classId: number) {
    this.selectedClassId.set(classId);
    this.selectedCareerId.set(null);
  }

  selectCareer(careerId: number) {
    this.selectedCareerId.set(careerId);
    // the first level unless the player picks another
    this.selectedLevel.set(1);
    this.careerRequest.emit(careerId);
  }

  cancel() {
    this.mode.set(null);
  }

  /** the selection panel, while open */
  private panel = viewChild<ElementRef<HTMLElement>>('panel');

  /**
   * A press outside the selection panel closes it, as "Annulla" does. On press, not on click, as
   * the panels to add items; the composed path, not `contains`: the press may remove its target.
   */
  onDocumentPointerDown(event: PointerEvent) {
    const panel = this.panel()?.nativeElement;
    if (this.mode() !== null && panel && !event.composedPath().includes(panel)) {
      this.cancel();
    }
  }

  confirm() {
    if (!this.canConfirm()) return;
    if (this.mode() === 'level') {
      this.careerChange.emit({ careerId: this.current().id, level: this.selectedLevel() });
    } else {
      const careerId = this.selectedCareerId();
      if (careerId === null) return;
      this.careerChange.emit({ careerId, level: this.selectedLevel() });
    }
    this.mode.set(null);
  }

  /** The loaded details when they are those of this career, null while another is shown. */
  private detailsOf(careerId: number | null): CareerOption | null {
    const details = this.careerDetails();
    return details !== null && details.id === careerId ? details : null;
  }
}
