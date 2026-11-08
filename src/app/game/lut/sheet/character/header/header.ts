import { Component, input, output, signal } from '@angular/core';
import { CharacterHeader } from './header.types';
import { FormsModule } from '@angular/forms';
import { AutoFocus } from '@game/shared/auto-focus';

@Component({
  selector: 'app-header',
  imports: [FormsModule, AutoFocus],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  characterHeader = input.required<CharacterHeader>();
  nameChange = output<string>();

  editingName = signal(false);
  draftName = signal('');

  startEditName() {
    this.draftName.set(this.characterHeader().name);
    this.editingName.set(true);
  }

  confirmEditName() {
    if (!this.editingName()) return;

    const value = this.draftName().trim();
    this.editingName.set(false);
    if (value && value !== this.characterHeader().name) {
      this.nameChange.emit(value);
    }
  }
}
