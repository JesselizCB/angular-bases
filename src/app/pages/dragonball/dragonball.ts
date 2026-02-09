import { NgClass } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

interface Character {
  id: number;
  name: string;
  power: number;
}

@Component({
  selector: 'app-dragonball',
  imports: [NgClass],
  templateUrl: './dragonball.html',
})
export class Dragonball {
  name = signal('Dragonball');
  power = signal(9001);

  characters = signal<Character[]>([
    { id: 1, name: 'Goku', power: 9001 },
    // { id: 2, name: 'Vegeta', power: 8500 },
    // { id: 3, name: 'Gohan', power: 7000 },
    // { id: 4, name: 'Trunks', power: 500 }
  ]);

  // powerClasses = computed(() => {
  //   return this.characters().map(character => {
  //     if (character.power > 9000) {
  //       return 'over-9000';
  //     } else if (character.power > 8000) {
  //       return 'over-8000';
  //     } else {
  //       return 'under-8000';
  //     }
  //   });
  // });

  addCharacter() {
    if(!this.name() || this.power() <= 0) {
      return;
    }
    const newCharacter: Character = {
      id: this.characters().length + 1,
      name: this.name(),
      power: this.power()
    };
    this.characters.update(current => [...current, newCharacter]);
    this.resetFields();
  }

  resetFields() {
    this.name.set('');
    this.power.set(0);
  }
}
