import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Character } from '../../../interfaces/character.interfaces';

@Component({
  selector: 'dragonball-character-list',
  templateUrl: './character-list.html'
})
export class CharacterList {
  // characters: Input.required<Character[]>[];
  characters = input.required<Character[]>();

}
