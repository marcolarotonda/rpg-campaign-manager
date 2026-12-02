import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { forkJoin, Observable } from 'rxjs';
import { CharacterComponent } from './character/character';
import { CharacterCreation } from './character-creation/character-creation';
import {
  CareerOption,
  ClassOption,
  CreateCharacterBody,
  RaceOption,
} from './character-creation/character-creation.types';
import { SheetService } from './sheet.service';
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
  NewItemBody,
  QualityOption,
  TalentAdvancementUpdate,
  UpdateCharacterStatsBody,
  WeaponInput,
  WeaponUpdate,
} from './sheet.types';

@Component({
  selector: 'app-sheet',
  imports: [CharacterCreation, CharacterComponent],
  templateUrl: './sheet.html',
  styleUrl: './sheet.css',
})
export class Sheet {
  private sheetService = inject(SheetService);

  isLoading = signal(false);
  errorMessage = signal('');
  character = signal<Character | null>(null);

  characterNotFound = signal(false);
  races = signal<RaceOption[] | null>(null);
  classes = signal<ClassOption[] | null>(null);
  career = signal<CareerOption | null>(null);
  isLoadingCreationData = signal(false);
  isLoadingCareer = signal(false);
  // advancing or changing career on the sheet: the classes and career signals above are shared
  // with the creation, which never shows at the same time
  isSavingCareer = signal(false);
  careerErrorMessage = signal('');
  isCreatingCharacter = signal(false);
  creationErrorMessage = signal('');

  availableAbilities = signal<AvailableAbility[] | null>(null);
  isLoadingAvailableAbilities = signal(false);
  isAddingAbility = signal(false);
  abilityErrorMessage = signal('');

  characteristicErrorMessage = signal('');
  statsErrorMessage = signal('');
  availableTalents = signal<AvailableTalent[] | null>(null);
  isLoadingAvailableTalents = signal(false);
  isAddingTalent = signal(false);
  talentErrorMessage = signal('');
  availableMiracles = signal<AvailableMiracle[] | null>(null);
  isLoadingAvailableMiracles = signal(false);
  isAddingMiracle = signal(false);
  faithErrorMessage = signal('');
  availableSpells = signal<AvailableSpell[] | null>(null);
  isLoadingAvailableSpells = signal(false);
  isAddingSpell = signal(false);
  magicErrorMessage = signal('');
  isDeletingCharacter = signal(false);
  isAddingItem = signal(false);
  itemErrorMessage = signal('');
  weaponCatalogue = signal<CatalogueWeapon[] | null>(null);
  weaponQualities = signal<QualityOption[] | null>(null);
  isLoadingWeaponCatalogue = signal(false);
  isSavingWeapon = signal(false);
  weaponErrorMessage = signal('');
  armourCatalogue = signal<CatalogueArmour[] | null>(null);
  armourQualities = signal<QualityOption[] | null>(null);
  isLoadingArmourCatalogue = signal(false);
  isSavingArmour = signal(false);
  armourErrorMessage = signal('');

  constructor() {
    this.loadSheet();
  }

  private loadSheet() {
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.characterNotFound.set(false);

    this.sheetService.getSheet().subscribe({
      next: (character) => {
        this.character.set(character);
        this.isLoading.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.isLoading.set(false);

        if (err.status === 404) {
          this.characterNotFound.set(true);
          this.loadCreationData();
        } else {
          this.errorMessage.set('Impossibile caricare la scheda del personaggio.');
        }
      },
    });
  }

  private loadCreationData() {
    this.isLoadingCreationData.set(true);

    forkJoin({
      races: this.sheetService.getRaces(),
      classes: this.sheetService.getClasses(),
    }).subscribe({
      next: ({ races, classes }) => {
        this.races.set(races);
        this.classes.set(classes);
        this.isLoadingCreationData.set(false);
      },
      error: () => {
        this.errorMessage.set('Impossibile caricare razze e classi disponibili.');
        this.isLoadingCreationData.set(false);
      },
    });
  }

  onCareerRequest(careerId: number) {
    this.isLoadingCareer.set(true);
    this.creationErrorMessage.set('');

    this.sheetService.getCareer(careerId).subscribe({
      next: (career) => {
        this.career.set(career);
        this.isLoadingCareer.set(false);
      },
      error: () => {
        this.creationErrorMessage.set('Impossibile caricare la carriera selezionata.');
        this.isLoadingCareer.set(false);
      },
    });
  }

  onCharacterCreate(body: CreateCharacterBody) {
    this.isCreatingCharacter.set(true);
    this.creationErrorMessage.set('');

    this.sheetService.createCharacter(body).subscribe({
      next: () => {
        this.isCreatingCharacter.set(false);
        this.loadSheet();
      },
      error: (err: HttpErrorResponse) => {
        this.isCreatingCharacter.set(false);
        this.creationErrorMessage.set(
          err.status === 409
            ? 'Esiste già un personaggio con questo nome.'
            : 'Impossibile creare il personaggio.',
        );
      },
    });
  }

  onAvailableAbilitiesRequest() {
    this.isLoadingAvailableAbilities.set(true);
    this.abilityErrorMessage.set('');

    this.sheetService.getAvailableAbilities().subscribe({
      next: (abilities) => {
        this.availableAbilities.set(abilities);
        this.isLoadingAvailableAbilities.set(false);
      },
      error: () => {
        this.abilityErrorMessage.set('Impossibile caricare le abilità disponibili.');
        this.isLoadingAvailableAbilities.set(false);
      },
    });
  }

  onAbilityAdd(specializationId: number) {
    this.isAddingAbility.set(true);
    this.abilityErrorMessage.set('');

    this.sheetService.addAbility(specializationId).subscribe({
      next: () => {
        // no longer available: drop it without reloading the list
        this.availableAbilities.update(
          (abilities) => abilities?.filter((a) => a.id !== specializationId) ?? null,
        );
        this.refreshSheet(
          () => this.isAddingAbility.set(false),
          () =>
            this.abilityErrorMessage.set('Abilità aggiunta, ma impossibile ricaricare la scheda.'),
        );
      },
      error: (err: HttpErrorResponse) => {
        this.isAddingAbility.set(false);
        this.abilityErrorMessage.set(
          err.status === 409
            ? 'Il personaggio ha già questa abilità.'
            : "Impossibile aggiungere l'abilità.",
        );
      },
    });
  }

  onAbilityAdvancementUpdate(update: AbilityAdvancementUpdate) {
    this.abilityErrorMessage.set('');

    this.sheetService.updateAbilityAdvancement(update).subscribe({
      // reloaded rather than patched locally: the backend computes the ability value
      next: () =>
        this.refreshSheet(
          () => {},
          () =>
            this.abilityErrorMessage.set(
              'Avanzamenti salvati, ma impossibile ricaricare la scheda.',
            ),
        ),
      error: () => this.abilityErrorMessage.set('Impossibile salvare gli avanzamenti.'),
    });
  }

  onAbilityRemove(specializationId: number) {
    this.abilityErrorMessage.set('');

    this.sheetService.removeAbility(specializationId).subscribe({
      next: () =>
        // the add panel reloads the available list each time it opens
        this.refreshSheet(
          () => {},
          () =>
            this.abilityErrorMessage.set('Abilità rimossa, ma impossibile ricaricare la scheda.'),
        ),
      error: () => this.abilityErrorMessage.set("Impossibile rimuovere l'abilità."),
    });
  }

  onStatsUpdate(changes: UpdateCharacterStatsBody) {
    this.statsErrorMessage.set('');

    this.sheetService.updateStats(changes).subscribe({
      next: () => {
        // fate and resilience move the max of fortune and resolve, and with it their current
        // value: reloaded rather than patched locally
        if (changes.fate !== undefined || changes.resilience !== undefined) {
          this.refreshSheet(
            () => {},
            () =>
              this.statsErrorMessage.set(
                'Statistiche salvate, ma impossibile ricaricare la scheda.',
              ),
          );
          return;
        }
        // nothing else depends on the other stats: patched locally, capping the current value
        // of the pools to their max as the backend does
        this.character.update((c) => {
          if (!c) {
            return c;
          }
          const next = { ...c, ...changes };
          return {
            ...next,
            healthCurrent: Math.min(next.healthCurrent, next.healthMax),
            fortuneCurrent: Math.min(next.fortuneCurrent, next.fortuneMax),
            resolveCurrent: Math.min(next.resolveCurrent, next.resolveMax),
          };
        });
      },
      error: () => this.statsErrorMessage.set('Impossibile salvare le statistiche.'),
    });
  }

  /** Nothing depends on the Sin Points: patched locally. */
  onSinUpdate(sin: number) {
    this.faithErrorMessage.set('');

    this.sheetService.updateStats({ sin }).subscribe({
      next: () => this.character.update((c) => (c ? { ...c, sin } : c)),
      error: () => this.faithErrorMessage.set('Impossibile salvare i Punti Peccato.'),
    });
  }

  onAvailableMiraclesRequest() {
    this.isLoadingAvailableMiracles.set(true);
    this.faithErrorMessage.set('');

    this.sheetService.getAvailableMiracles().subscribe({
      next: (miracles) => {
        this.availableMiracles.set(miracles);
        this.isLoadingAvailableMiracles.set(false);
      },
      error: () => {
        this.faithErrorMessage.set('Impossibile caricare i miracoli disponibili.');
        this.isLoadingAvailableMiracles.set(false);
      },
    });
  }

  onMiracleAdd(miracleId: number) {
    this.isAddingMiracle.set(true);
    this.faithErrorMessage.set('');

    this.sheetService.addMiracle(miracleId).subscribe({
      // the cost of the others grows with each miracle known: the list is reloaded when opened
      next: () =>
        this.refreshSheet(
          () => this.isAddingMiracle.set(false),
          () =>
            this.faithErrorMessage.set('Miracolo aggiunto, ma impossibile ricaricare la scheda.'),
        ),
      error: (err) => {
        this.isAddingMiracle.set(false);
        this.faithErrorMessage.set(
          err.status === 409
            ? 'Il personaggio conosce già questo miracolo.'
            : 'Impossibile aggiungere il miracolo.',
        );
      },
    });
  }

  onMiracleRemove(miracleId: number) {
    this.faithErrorMessage.set('');

    this.sheetService.removeMiracle(miracleId).subscribe({
      next: () =>
        this.refreshSheet(
          () => {},
          () =>
            this.faithErrorMessage.set('Miracolo rimosso, ma impossibile ricaricare la scheda.'),
        ),
      error: () => this.faithErrorMessage.set('Impossibile rimuovere il miracolo.'),
    });
  }

  onAvailableSpellsRequest() {
    this.isLoadingAvailableSpells.set(true);
    this.magicErrorMessage.set('');

    this.sheetService.getAvailableSpells().subscribe({
      next: (spells) => {
        this.availableSpells.set(spells);
        this.isLoadingAvailableSpells.set(false);
      },
      error: () => {
        this.magicErrorMessage.set('Impossibile caricare gli incantesimi disponibili.');
        this.isLoadingAvailableSpells.set(false);
      },
    });
  }

  onSpellAdd(spellId: number) {
    this.isAddingSpell.set(true);
    this.magicErrorMessage.set('');

    this.sheetService.addSpell(spellId).subscribe({
      // the cost of the others grows with each spell known: the list is reloaded when opened
      next: () =>
        this.refreshSheet(
          () => this.isAddingSpell.set(false),
          () =>
            this.magicErrorMessage.set(
              'Incantesimo aggiunto, ma impossibile ricaricare la scheda.',
            ),
        ),
      error: (err) => {
        this.isAddingSpell.set(false);
        this.magicErrorMessage.set(
          err.status === 409
            ? 'Il personaggio conosce già questo incantesimo.'
            : "Impossibile aggiungere l'incantesimo.",
        );
      },
    });
  }

  onSpellRemove(spellId: number) {
    this.magicErrorMessage.set('');

    this.sheetService.removeSpell(spellId).subscribe({
      next: () =>
        this.refreshSheet(
          () => {},
          () =>
            this.magicErrorMessage.set('Incantesimo rimosso, ma impossibile ricaricare la scheda.'),
        ),
      error: () => this.magicErrorMessage.set("Impossibile rimuovere l'incantesimo."),
    });
  }

  onCharacteristicUpdate(update: CharacteristicUpdate) {
    this.characteristicErrorMessage.set('');

    this.sheetService.updateCharacteristic(update).subscribe({
      // reloaded rather than patched locally: the ability values depend on it
      next: () =>
        this.refreshSheet(
          () => {},
          () =>
            this.characteristicErrorMessage.set(
              'Caratteristica salvata, ma impossibile ricaricare la scheda.',
            ),
        ),
      error: () => this.characteristicErrorMessage.set('Impossibile salvare la caratteristica.'),
    });
  }

  onAvailableTalentsRequest() {
    this.isLoadingAvailableTalents.set(true);
    this.talentErrorMessage.set('');

    this.sheetService.getAvailableTalents().subscribe({
      next: (talents) => {
        this.availableTalents.set(talents);
        this.isLoadingAvailableTalents.set(false);
      },
      error: () => {
        this.talentErrorMessage.set('Impossibile caricare i talenti disponibili.');
        this.isLoadingAvailableTalents.set(false);
      },
    });
  }

  onTalentAdd(specializationId: number) {
    this.isAddingTalent.set(true);
    this.talentErrorMessage.set('');

    this.sheetService.addTalent(specializationId).subscribe({
      next: () => {
        // no longer available: drop it without reloading the list
        this.availableTalents.update(
          (talents) => talents?.filter((t) => t.id !== specializationId) ?? null,
        );
        this.refreshSheet(
          () => this.isAddingTalent.set(false),
          () =>
            this.talentErrorMessage.set('Talento aggiunto, ma impossibile ricaricare la scheda.'),
        );
      },
      error: (err: HttpErrorResponse) => {
        this.isAddingTalent.set(false);
        this.talentErrorMessage.set(
          err.status === 409
            ? 'Il personaggio ha già questo talento.'
            : 'Impossibile aggiungere il talento.',
        );
      },
    });
  }

  onTalentAdvancementUpdate(update: TalentAdvancementUpdate) {
    this.talentErrorMessage.set('');

    this.sheetService.updateTalentAdvancement(update).subscribe({
      // reloaded rather than patched locally: the wounds and characteristics depend on some talents (Gagliardo, Forzuto)
      next: () =>
        this.refreshSheet(
          () => {},
          () =>
            this.talentErrorMessage.set(
              'Grado del talento salvato, ma impossibile ricaricare la scheda.',
            ),
        ),
      error: () => this.talentErrorMessage.set('Impossibile salvare il grado del talento.'),
    });
  }

  onTalentRemove(specializationId: number) {
    this.talentErrorMessage.set('');

    this.sheetService.removeTalent(specializationId).subscribe({
      // reloaded rather than patched locally: the wounds and characteristics depend on some talents (Gagliardo, Forzuto);
      // the add panel reloads the available list each time it opens
      next: () =>
        this.refreshSheet(
          () => {},
          () =>
            this.talentErrorMessage.set('Talento rimosso, ma impossibile ricaricare la scheda.'),
        ),
      error: () => this.talentErrorMessage.set('Impossibile rimuovere il talento.'),
    });
  }

  onItemAdd(body: NewItemBody) {
    this.isAddingItem.set(true);
    this.itemErrorMessage.set('');

    this.sheetService.addItem(body).subscribe({
      // nothing on the sheet derives from items: appended locally, no reload
      next: ({ id }) => {
        this.isAddingItem.set(false);
        this.character.update((c) => c && { ...c, items: [...c.items, { id, ...body }] });
      },
      error: (err: HttpErrorResponse) => {
        this.isAddingItem.set(false);
        this.itemErrorMessage.set(this.itemError(err, "Impossibile aggiungere l'oggetto."));
      },
    });
  }

  onItemUpdate(update: ItemUpdate) {
    this.itemErrorMessage.set('');

    this.sheetService.updateItem(update).subscribe({
      next: () =>
        this.character.update(
          (c) =>
            c && {
              ...c,
              items: c.items.map((item) =>
                item.id === update.id ? { ...item, ...update.changes } : item,
              ),
            },
        ),
      error: (err: HttpErrorResponse) =>
        this.itemErrorMessage.set(this.itemError(err, "Impossibile salvare l'oggetto.")),
    });
  }

  onItemRemove(id: number) {
    this.itemErrorMessage.set('');

    this.sheetService.removeItem(id).subscribe({
      next: () =>
        this.character.update(
          (c) => c && { ...c, items: c.items.filter((item) => item.id !== id) },
        ),
      error: () => this.itemErrorMessage.set("Impossibile rimuovere l'oggetto."),
    });
  }

  /** The catalogue and the qualities do not change: loaded once, when first needed. */
  onWeaponCatalogueRequest() {
    if (this.weaponCatalogue() && this.weaponQualities()) return;
    if (this.isLoadingWeaponCatalogue()) return;
    this.isLoadingWeaponCatalogue.set(true);
    this.weaponErrorMessage.set('');

    forkJoin({
      catalogue: this.sheetService.getWeapons(),
      qualities: this.sheetService.getWeaponQualities(),
    }).subscribe({
      next: ({ catalogue, qualities }) => {
        this.weaponCatalogue.set(catalogue);
        this.weaponQualities.set(qualities);
        this.isLoadingWeaponCatalogue.set(false);
      },
      error: () => {
        this.weaponErrorMessage.set('Impossibile caricare le armi del manuale.');
        this.isLoadingWeaponCatalogue.set(false);
      },
    });
  }

  onWeaponAdd(weaponId: number) {
    this.saveWeapon(this.sheetService.addWeapon(weaponId), "Impossibile aggiungere l'arma.");
  }

  onCustomWeaponAdd(body: WeaponInput) {
    this.saveWeapon(this.sheetService.addCustomWeapon(body), "Impossibile aggiungere l'arma.");
  }

  onWeaponUpdate(update: WeaponUpdate) {
    this.saveWeapon(this.sheetService.updateWeapon(update), "Impossibile salvare l'arma.");
  }

  /** Applied at once (the shield follows the checkbox), undone if the save fails. */
  onWeaponWieldedChange(change: WeaponWieldedChange) {
    this.weaponErrorMessage.set('');
    const setWielded = (wielded: boolean) =>
      this.character.update(
        (c) =>
          c && {
            ...c,
            weapons: c.weapons.map((w) => (w.id === change.id ? { ...w, wielded } : w)),
          },
      );
    setWielded(change.wielded);

    this.sheetService.setWeaponWielded(change).subscribe({
      error: () => {
        setWielded(!change.wielded);
        this.weaponErrorMessage.set("Impossibile salvare se l'arma è impugnata.");
      },
    });
  }

  onWeaponRemove(id: number) {
    this.weaponErrorMessage.set('');

    this.sheetService.removeWeapon(id).subscribe({
      next: () =>
        this.character.update(
          (c) => c && { ...c, weapons: c.weapons.filter((weapon) => weapon.id !== id) },
        ),
      error: () => this.weaponErrorMessage.set("Impossibile rimuovere l'arma."),
    });
  }

  /** The catalogue and the qualities do not change: loaded once, when first needed. */
  onArmourCatalogueRequest() {
    if (this.armourCatalogue() && this.armourQualities()) return;
    if (this.isLoadingArmourCatalogue()) return;
    this.isLoadingArmourCatalogue.set(true);
    this.armourErrorMessage.set('');

    forkJoin({
      catalogue: this.sheetService.getArmour(),
      qualities: this.sheetService.getArmourQualities(),
    }).subscribe({
      next: ({ catalogue, qualities }) => {
        this.armourCatalogue.set(catalogue);
        this.armourQualities.set(qualities);
        this.isLoadingArmourCatalogue.set(false);
      },
      error: () => {
        this.armourErrorMessage.set('Impossibile caricare le armature del manuale.');
        this.isLoadingArmourCatalogue.set(false);
      },
    });
  }

  onArmourAdd(armourId: number) {
    this.saveArmour(this.sheetService.addArmour(armourId), "Impossibile aggiungere l'armatura.");
  }

  onCustomArmourAdd(body: ArmourInput) {
    this.saveArmour(this.sheetService.addCustomArmour(body), "Impossibile aggiungere l'armatura.");
  }

  onArmourUpdate(update: ArmourUpdate) {
    this.saveArmour(this.sheetService.updateArmour(update), "Impossibile salvare l'armatura.");
  }

  /** Applied at once (the PA follow the checkbox), undone if the save fails. */
  onArmourWornChange(change: ArmourWornChange) {
    this.armourErrorMessage.set('');
    const setWorn = (worn: boolean) =>
      this.character.update(
        (c) =>
          c && { ...c, armour: c.armour.map((a) => (a.id === change.id ? { ...a, worn } : a)) },
      );
    setWorn(change.worn);

    this.sheetService.setArmourWorn(change).subscribe({
      error: () => {
        setWorn(!change.worn);
        this.armourErrorMessage.set("Impossibile salvare se l'armatura è indossata.");
      },
    });
  }

  onArmourRemove(id: number) {
    this.armourErrorMessage.set('');

    this.sheetService.removeArmour(id).subscribe({
      next: () =>
        this.character.update((c) => c && { ...c, armour: c.armour.filter((a) => a.id !== id) }),
      error: () => this.armourErrorMessage.set("Impossibile rimuovere l'armatura."),
    });
  }

  /** Reloaded rather than patched locally: the backend copies values and qualities. */
  private saveArmour(request: Observable<unknown>, errorMessage: string) {
    this.isSavingArmour.set(true);
    this.armourErrorMessage.set('');

    request.subscribe({
      next: () =>
        this.refreshSheet(
          () => this.isSavingArmour.set(false),
          () =>
            this.armourErrorMessage.set('Armatura salvata, ma impossibile ricaricare la scheda.'),
        ),
      error: () => {
        this.isSavingArmour.set(false);
        this.armourErrorMessage.set(errorMessage);
      },
    });
  }

  /** Reloaded rather than patched locally: the backend copies values and qualities. */
  private saveWeapon(request: Observable<unknown>, errorMessage: string) {
    this.isSavingWeapon.set(true);
    this.weaponErrorMessage.set('');

    request.subscribe({
      next: () =>
        this.refreshSheet(
          () => this.isSavingWeapon.set(false),
          () => this.weaponErrorMessage.set('Arma salvata, ma impossibile ricaricare la scheda.'),
        ),
      error: () => {
        this.isSavingWeapon.set(false);
        this.weaponErrorMessage.set(errorMessage);
      },
    });
  }

  private itemError(err: HttpErrorResponse, fallback: string): string {
    return err.status === 409 ? 'Esiste già un oggetto con questo nome.' : fallback;
  }

  onCharacterDelete() {
    this.isDeletingCharacter.set(true);
    this.errorMessage.set('');

    this.sheetService.deleteCharacter().subscribe({
      next: () => {
        this.isDeletingCharacter.set(false);
        this.resetCharacterState();
        // same state as a user without a character: the creation wizard
        this.characterNotFound.set(true);
        this.loadCreationData();
      },
      error: () => {
        this.isDeletingCharacter.set(false);
        this.errorMessage.set('Impossibile eliminare il personaggio.');
      },
    });
  }

  /** Drops everything tied to the deleted character, so the next one starts clean. */
  private resetCharacterState() {
    this.character.set(null);
    this.career.set(null);
    this.creationErrorMessage.set('');
    this.availableAbilities.set(null);
    this.abilityErrorMessage.set('');
    this.characteristicErrorMessage.set('');
    this.statsErrorMessage.set('');
    this.availableTalents.set(null);
    this.talentErrorMessage.set('');
    this.itemErrorMessage.set('');
    this.weaponErrorMessage.set('');
    this.armourErrorMessage.set('');
  }

  /** Reloads the sheet in place, without the loading state of the first load. */
  /** The classes, loaded once: the catalogue does not change. */
  onCareerClassesRequest() {
    if (this.classes() !== null) return;
    this.careerErrorMessage.set('');
    this.sheetService.getClasses().subscribe({
      next: (classes) => this.classes.set(classes),
      error: () => this.careerErrorMessage.set('Impossibile caricare le classi.'),
    });
  }

  onCareerDetailsRequest(careerId: number) {
    if (this.career()?.id === careerId) return;
    this.careerErrorMessage.set('');
    this.sheetService.getCareer(careerId).subscribe({
      next: (career) => this.career.set(career),
      error: () => this.careerErrorMessage.set('Impossibile caricare la carriera.'),
    });
  }

  onCareerChange(change: CareerChange) {
    this.isSavingCareer.set(true);
    this.careerErrorMessage.set('');

    this.sheetService.setCareer(change).subscribe({
      // reloaded rather than patched locally: tier and standing follow the new level
      next: () =>
        this.refreshSheet(
          () => this.isSavingCareer.set(false),
          () =>
            this.careerErrorMessage.set(
              'Carriera aggiornata, ma impossibile ricaricare la scheda.',
            ),
        ),
      error: () => {
        this.isSavingCareer.set(false);
        this.careerErrorMessage.set('Impossibile aggiornare la carriera.');
      },
    });
  }

  onCareerRemove(careerId: number) {
    this.isSavingCareer.set(true);
    this.careerErrorMessage.set('');

    this.sheetService.removeCareer(careerId).subscribe({
      // reloaded rather than patched locally: removing the current career changes tier and standing
      next: () =>
        this.refreshSheet(
          () => this.isSavingCareer.set(false),
          () =>
            this.careerErrorMessage.set('Carriera rimossa, ma impossibile ricaricare la scheda.'),
        ),
      error: () => {
        this.isSavingCareer.set(false);
        this.careerErrorMessage.set('Impossibile rimuovere la carriera.');
      },
    });
  }

  private refreshSheet(done: () => void, onError: () => void) {
    this.sheetService.getSheet().subscribe({
      next: (character) => {
        this.character.set(character);
        done();
      },
      error: () => {
        onError();
        done();
      },
    });
  }
}
