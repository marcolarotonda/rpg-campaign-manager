import { Component, computed, input, OnInit, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoFocus } from '@game/shared/auto-focus';
import {
  CharacterWeapon,
  QualityOption,
  WEAPON_REACHES,
  WeaponInput,
  WeaponKind,
  WeaponReach,
} from '@game/warhammer/sheet/sheet.types';
import { draftToPrice, EMPTY_PRICE_DRAFT, PriceDraft, priceToDraft } from '../../items/price';
import {
  QualityDraft,
  qualityDraftsToInput,
  qualityDraftsValid,
  QualityEditor,
  toQualityDrafts,
} from '../../quality-editor/quality-editor';
import { MELEE_GROUPS, RANGED_GROUPS } from '../weapon.utils';

/** The values of a custom weapon, or of one being edited (prefilled from `weapon`). */
@Component({
  selector: 'app-weapon-form',
  imports: [FormsModule, AutoFocus, QualityEditor],
  templateUrl: './weapon-form.html',
  styleUrl: './weapon-form.css',
})
export class WeaponForm implements OnInit {
  /** null for a new custom weapon */
  weapon = input<CharacterWeapon | null>(null);
  qualityOptions = input.required<QualityOption[]>();
  isSaving = input(false);
  confirmLabel = input('Salva');

  save = output<WeaponInput>();
  cancelled = output<void>();

  readonly reaches = WEAPON_REACHES;

  name = signal('');
  group = signal('');
  kind = signal<WeaponKind>('melee');
  twoHanded = signal(false);
  reach = signal<WeaponReach | null>(null);
  range = signal('');
  damage = signal<number | null>(null);
  damageAddsSb = signal(true);
  price = signal<PriceDraft>(EMPTY_PRICE_DRAFT);
  notes = signal('');
  qualities = signal<QualityDraft[]>([]);

  ngOnInit() {
    const weapon = this.weapon();
    if (!weapon) return;
    this.name.set(weapon.name);
    this.group.set(weapon.group);
    this.kind.set(weapon.kind);
    this.twoHanded.set(weapon.twoHanded);
    this.reach.set(weapon.reach);
    this.range.set(weapon.range ?? '');
    this.damage.set(weapon.damage);
    this.damageAddsSb.set(weapon.damageAddsSb);
    this.price.set(priceToDraft(weapon));
    this.notes.set(weapon.notes ?? '');
    this.qualities.set(toQualityDrafts(weapon.qualities, this.qualityOptions()));
  }

  groupSuggestions = computed(() => (this.kind() === 'melee' ? MELEE_GROUPS : RANGED_GROUPS));

  canSave = computed(
    () =>
      this.name().trim() !== '' &&
      this.group().trim() !== '' &&
      qualityDraftsValid(this.qualities()) &&
      !this.isSaving(),
  );

  updatePrice(part: keyof PriceDraft, value: number | null) {
    this.price.update((draft) => ({ ...draft, [part]: value }));
  }

  submit() {
    if (!this.canSave()) return;
    const melee = this.kind() === 'melee';
    const damage = this.damage();
    const range = this.range().trim();
    const notes = this.notes().trim();
    this.save.emit({
      name: this.name().trim(),
      group: this.group().trim(),
      kind: this.kind(),
      twoHanded: this.twoHanded(),
      reach: melee ? this.reach() : null,
      range: melee || range === '' ? null : range,
      damage: damage === null || Number.isNaN(damage) ? null : Math.trunc(damage),
      damageAddsSb: this.damageAddsSb(),
      ...draftToPrice(this.price()),
      notes: notes === '' ? null : notes,
      qualities: qualityDraftsToInput(this.qualities()),
    });
  }
}
