import { Component, computed, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ItemQuality, QualityOption } from '@game/warhammer/sheet/sheet.types';
import { Tooltip } from '@game/shared/tooltip';

/** A Quality or Flaw being edited, with its option (for name, grade and description). */
export type QualityDraft = { option: QualityOption; grade: number | null };

/** The qualities of an item, prefilled for the edit form; dropped if no longer an option. */
export function toQualityDrafts(
  qualities: ItemQuality[],
  options: QualityOption[],
): QualityDraft[] {
  return qualities.flatMap((q) => {
    const option = options.find((o) => o.id === q.id);
    return option ? [{ option, grade: q.grade }] : [];
  });
}

/** Graded qualities need a grade of at least 1. */
export function qualityDraftsValid(drafts: QualityDraft[]): boolean {
  return drafts.every((q) => !q.option.graded || (q.grade !== null && q.grade >= 1));
}

export function qualityDraftsToInput(drafts: QualityDraft[]) {
  return drafts.map((q) => ({
    qualityId: q.option.id,
    grade: q.option.graded ? q.grade : null,
  }));
}

/** The Qualities and Flaws of a weapon or an armour: chips with grade, plus a picker. */
@Component({
  selector: 'app-quality-editor',
  imports: [FormsModule, Tooltip],
  templateUrl: './quality-editor.html',
  styleUrl: './quality-editor.css',
})
export class QualityEditor {
  options = input.required<QualityOption[]>();
  qualities = model.required<QualityDraft[]>();

  /** The options not on the item yet, Qualities first and then Flaws. */
  available = computed(() => {
    const taken = new Set(this.qualities().map((q) => q.option.id));
    const free = this.options().filter((o) => !taken.has(o.id));
    return {
      qualities: free.filter((o) => o.kind === 'quality'),
      flaws: free.filter((o) => o.kind === 'flaw'),
    };
  });

  add(id: string) {
    const option = this.options().find((o) => o.id === Number(id));
    if (!option) return;
    this.qualities.update((list) => [...list, { option, grade: option.graded ? 1 : null }]);
  }

  setGrade(id: number, grade: number | null) {
    this.qualities.update((list) => list.map((q) => (q.option.id === id ? { ...q, grade } : q)));
  }

  remove(id: number) {
    this.qualities.update((list) => list.filter((q) => q.option.id !== id));
  }
}
