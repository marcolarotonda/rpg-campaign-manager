import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import {
  CareerOption,
  ClassOption,
  CreateCharacterBody,
  RaceOption,
} from './character-creation/character-creation.types';
import {
  AbilityAdvancementUpdate,
  ArmourInput,
  ArmourUpdate,
  ArmourWornChange,
  CareerChange,
  WeaponWieldedChange,
  CatalogueArmour,
  AvailableAbility,
  AvailableMiracle,
  AvailableSpell,
  AvailableTalent,
  CatalogueWeapon,
  Character,
  CharacteristicUpdate,
  ItemUpdate,
  Message,
  NewItemBody,
  QualityOption,
  TalentAdvancementUpdate,
  UpdateCharacterStatsBody,
  WeaponInput,
  WeaponUpdate,
} from './sheet.types';

@Injectable({ providedIn: 'root' })
export class SheetService {
  private apiUrl = environment.beApiUrl;
  private http = inject(HttpClient);

  getSheet() {
    return this.http.get<Character>(`${this.apiUrl}/characters`);
  }

  createCharacter(body: CreateCharacterBody) {
    return this.http.post<Message>(`${this.apiUrl}/characters`, body);
  }

  getAvailableAbilities() {
    return this.http.get<AvailableAbility[]>(`${this.apiUrl}/characters/abilities/available`);
  }

  addAbility(specializationId: number) {
    return this.http.post<Message>(`${this.apiUrl}/characters/abilities`, { specializationId });
  }

  updateAbilityAdvancement({ specializationId, advancement }: AbilityAdvancementUpdate) {
    return this.http.patch<Message>(`${this.apiUrl}/characters/abilities/${specializationId}`, {
      advancement,
    });
  }

  removeAbility(specializationId: number) {
    return this.http.delete<Message>(`${this.apiUrl}/characters/abilities/${specializationId}`);
  }

  getAvailableTalents() {
    return this.http.get<AvailableTalent[]>(`${this.apiUrl}/characters/talents/available`);
  }

  addTalent(specializationId: number) {
    return this.http.post<Message>(`${this.apiUrl}/characters/talents`, { specializationId });
  }

  updateTalentAdvancement({ specializationId, advancement }: TalentAdvancementUpdate) {
    return this.http.patch<Message>(`${this.apiUrl}/characters/talents/${specializationId}`, {
      advancement,
    });
  }

  removeTalent(specializationId: number) {
    return this.http.delete<Message>(`${this.apiUrl}/characters/talents/${specializationId}`);
  }

  getAvailableMiracles() {
    return this.http.get<AvailableMiracle[]>(`${this.apiUrl}/characters/miracles/available`);
  }

  addMiracle(miracleId: number) {
    return this.http.post<Message>(`${this.apiUrl}/characters/miracles`, { miracleId });
  }

  removeMiracle(miracleId: number) {
    return this.http.delete<Message>(`${this.apiUrl}/characters/miracles/${miracleId}`);
  }

  getAvailableSpells() {
    return this.http.get<AvailableSpell[]>(`${this.apiUrl}/characters/spells/available`);
  }

  addSpell(spellId: number) {
    return this.http.post<Message>(`${this.apiUrl}/characters/spells`, { spellId });
  }

  removeSpell(spellId: number) {
    return this.http.delete<Message>(`${this.apiUrl}/characters/spells/${spellId}`);
  }

  addItem(body: NewItemBody) {
    return this.http.post<{ id: number }>(`${this.apiUrl}/characters/items`, body);
  }

  updateItem({ id, changes }: ItemUpdate) {
    return this.http.patch<Message>(`${this.apiUrl}/characters/items/${id}`, changes);
  }

  removeItem(id: number) {
    return this.http.delete<Message>(`${this.apiUrl}/characters/items/${id}`);
  }

  getWeapons() {
    return this.http.get<CatalogueWeapon[]>(`${this.apiUrl}/weapons`);
  }

  getWeaponQualities() {
    return this.http.get<QualityOption[]>(`${this.apiUrl}/weapons/qualities`);
  }

  /** Copies a catalogue weapon to the character. */
  addWeapon(weaponId: number) {
    return this.http.post<{ id: number }>(`${this.apiUrl}/characters/weapons`, { weaponId });
  }

  addCustomWeapon(body: WeaponInput) {
    return this.http.post<{ id: number }>(`${this.apiUrl}/characters/weapons/custom`, body);
  }

  updateWeapon({ id, changes }: WeaponUpdate) {
    return this.http.patch<Message>(`${this.apiUrl}/characters/weapons/${id}`, changes);
  }

  removeWeapon(id: number) {
    return this.http.delete<Message>(`${this.apiUrl}/characters/weapons/${id}`);
  }

  getArmour() {
    return this.http.get<CatalogueArmour[]>(`${this.apiUrl}/armour`);
  }

  getArmourQualities() {
    return this.http.get<QualityOption[]>(`${this.apiUrl}/armour/qualities`);
  }

  /** Copies a catalogue armour to the character. */
  addArmour(armourId: number) {
    return this.http.post<{ id: number }>(`${this.apiUrl}/characters/armour`, { armourId });
  }

  addCustomArmour(body: ArmourInput) {
    return this.http.post<{ id: number }>(`${this.apiUrl}/characters/armour/custom`, body);
  }

  updateArmour({ id, changes }: ArmourUpdate) {
    return this.http.patch<Message>(`${this.apiUrl}/characters/armour/${id}`, changes);
  }

  setWeaponWielded({ id, wielded }: WeaponWieldedChange) {
    return this.http.patch<Message>(`${this.apiUrl}/characters/weapons/${id}`, { wielded });
  }

  setCareer(change: CareerChange) {
    return this.http.put<Message>(`${this.apiUrl}/characters/career`, change);
  }

  /**
   * Removes a career taken by mistake: a previous one leaves the history, the current one undoes
   * the change (back to the previous career). The only career cannot be removed.
   */
  removeCareer(careerId: number) {
    return this.http.delete<Message>(`${this.apiUrl}/characters/careers/${careerId}`);
  }

  setArmourWorn({ id, worn }: ArmourWornChange) {
    return this.http.patch<Message>(`${this.apiUrl}/characters/armour/${id}`, { worn });
  }

  removeArmour(id: number) {
    return this.http.delete<Message>(`${this.apiUrl}/characters/armour/${id}`);
  }

  deleteCharacter() {
    return this.http.delete<Message>(`${this.apiUrl}/characters`);
  }

  updateStats(body: UpdateCharacterStatsBody) {
    return this.http.patch<Message>(`${this.apiUrl}/characters`, body);
  }

  updateCharacteristic({ characteristicId, ...body }: CharacteristicUpdate) {
    return this.http.patch<Message>(
      `${this.apiUrl}/characters/characteristics/${characteristicId}`,
      body,
    );
  }

  getRaces() {
    return this.http.get<RaceOption[]>(`${this.apiUrl}/character-creation/races`);
  }

  getClasses() {
    return this.http.get<ClassOption[]>(`${this.apiUrl}/character-creation/classes`);
  }

  getCareer(careerId: number) {
    return this.http.get<CareerOption>(`${this.apiUrl}/character-creation/careers/${careerId}`);
  }
}
