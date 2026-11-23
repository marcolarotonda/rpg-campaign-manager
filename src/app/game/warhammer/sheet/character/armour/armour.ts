import { Component, computed, input, output, signal } from '@angular/core';
import { ConfirmDelete } from '@game/shared/confirm-delete/confirm-delete';
import { OrnateBox } from '@game/shared/ornate-box/ornate-box';
import {
  ArmourInput,
  ArmourUpdate,
  ArmourWornChange,
  CatalogueArmour,
  CharacterArmour,
  CharacterWeapon,
  QualityOption,
} from '@game/warhammer/sheet/sheet.types';
import { formatPrice } from '../character.utils';
import { qualityLabel } from '../weapons/weapon.utils';
import { ArmourAdd } from './armour-add/armour-add';
import { ArmourForm } from './armour-form/armour-form';
import { HIT_LOCATIONS, locationPoints, locationsLabel, shieldPoints } from './armour.utils';
import { Tooltip } from '@game/shared/tooltip';

/** The armour of the character, with the Armour Points of each hit location. */
@Component({
  selector: 'app-armour',
  imports: [OrnateBox, ConfirmDelete, ArmourAdd, ArmourForm, Tooltip],
  templateUrl: './armour.html',
  styleUrl: './armour.css',
})
export class Armour {
  armour = input.required<CharacterArmour[]>();
  /** for the shield, which adds its Armour Points when blocking */
  weapons = input.required<CharacterWeapon[]>();
  catalogue = input<CatalogueArmour[] | null>(null);
  qualityOptions = input<QualityOption[] | null>(null);
  isLoadingCatalogue = input(false);
  isSaving = input(false);
  errorMessage = input('');

  /** Fired when the catalogue or the quality list is needed: loaded on demand. */
  catalogueRequest = output<void>();
  armourAdd = output<number>();
  customAdd = output<ArmourInput>();
  armourUpdate = output<ArmourUpdate>();
  armourRemove = output<number>();
  wornChange = output<ArmourWornChange>();

  locations = computed(() =>
    HIT_LOCATIONS.map((hit) => ({
      ...hit,
      points: locationPoints(this.armour(), hit.location),
    })),
  );

  shield = computed(() => shieldPoints(this.weapons()));

  rows = computed(() =>
    this.armour().map((a) => ({
      armour: a,
      locations: locationsLabel(a),
      qualities: a.qualities.map((q) => ({
        id: q.id,
        label: qualityLabel(q),
        flaw: q.kind === 'flaw',
        description: q.description,
      })),
      price: formatPrice(a),
    })),
  );

  editingId = signal<number | null>(null);
  editing = computed(() => this.armour().find((a) => a.id === this.editingId()) ?? null);

  startEdit(id: number) {
    this.catalogueRequest.emit();
    this.editingId.set(id);
  }

  saveEdit(changes: ArmourInput) {
    const id = this.editingId();
    if (id === null) return;
    this.armourUpdate.emit({ id, changes });
    this.editingId.set(null);
  }
}
