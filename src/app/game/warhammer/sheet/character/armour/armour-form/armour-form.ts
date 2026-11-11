import { Component, computed, input, OnInit, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoFocus } from '@game/shared/auto-focus';
import { ArmourInput, CharacterArmour, QualityOption } from '@game/warhammer/sheet/sheet.types';
import { draftToPrice, EMPTY_PRICE_DRAFT, PriceDraft, priceToDraft } from '../../items/price';
import {
  QualityDraft,
  qualityDraftsToInput,
  qualityDraftsValid,
  QualityEditor,
  toQualityDrafts,
} from '../../quality-editor/quality-editor';

/** The materials of the manual table, suggested as armour type. */
const ARMOUR_GROUPS = ['Cuoio Morbido', 'Cuoio Bollito', 'Maglia', 'Piastre', 'Armature Rapide'];

/** The values of a custom piece of armour, or of one being edited (prefilled from `armour`). */
@Component({
  selector: 'app-armour-form',
  imports: [FormsModule, AutoFocus, QualityEditor],
  templateUrl: './armour-form.html',
  styleUrl: './armour-form.css',
})
export class ArmourForm implements OnInit {
  /** null for a new custom piece */
  armour = input<CharacterArmour | null>(null);
  qualityOptions = input.required<QualityOption[]>();
  isSaving = input(false);
  confirmLabel = input('Salva');

  save = output<ArmourInput>();
  cancelled = output<void>();

  readonly groupSuggestions = ARMOUR_GROUPS;

  name = signal('');
  group = signal('');
  coversHead = signal(false);
  coversArms = signal(false);
  coversBody = signal(false);
  coversLegs = signal(false);
  ap = signal<number | null>(1);
  penalty = signal('');
  price = signal<PriceDraft>(EMPTY_PRICE_DRAFT);
  notes = signal('');
  qualities = signal<QualityDraft[]>([]);

  ngOnInit() {
    const armour = this.armour();
    if (!armour) return;
    this.name.set(armour.name);
    this.group.set(armour.group);
    this.coversHead.set(armour.coversHead);
    this.coversArms.set(armour.coversArms);
    this.coversBody.set(armour.coversBody);
    this.coversLegs.set(armour.coversLegs);
    this.ap.set(armour.ap);
    this.penalty.set(armour.penalty ?? '');
    this.price.set(priceToDraft(armour));
    this.notes.set(armour.notes ?? '');
    this.qualities.set(toQualityDrafts(armour.qualities, this.qualityOptions()));
  }

  coversSomething = computed(
    () => this.coversHead() || this.coversArms() || this.coversBody() || this.coversLegs(),
  );

  canSave = computed(() => {
    const ap = this.ap();
    return (
      this.name().trim() !== '' &&
      this.group().trim() !== '' &&
      this.coversSomething() &&
      ap !== null &&
      !Number.isNaN(ap) &&
      ap >= 0 &&
      qualityDraftsValid(this.qualities()) &&
      !this.isSaving()
    );
  });

  updatePrice(part: keyof PriceDraft, value: number | null) {
    this.price.update((draft) => ({ ...draft, [part]: value }));
  }

  submit() {
    if (!this.canSave()) return;
    const penalty = this.penalty().trim();
    const notes = this.notes().trim();
    this.save.emit({
      name: this.name().trim(),
      group: this.group().trim(),
      coversHead: this.coversHead(),
      coversArms: this.coversArms(),
      coversBody: this.coversBody(),
      coversLegs: this.coversLegs(),
      ap: Math.trunc(this.ap() ?? 0),
      penalty: penalty === '' ? null : penalty,
      ...draftToPrice(this.price()),
      notes: notes === '' ? null : notes,
      qualities: qualityDraftsToInput(this.qualities()),
    });
  }
}
