import { NgClass } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-dragonball',
  imports: [],
  templateUrl: './dragonball-page.component.html',
  styleUrl: './dragonball-page.component.css',
})
export class DragonballPageComponent {
  name = signal('');
  power = signal(0);

  characters = signal([{ id: 1, name: 'Goku', power: 9001 }]);

  powerClasses = computed(() => {
    return {
      'text-danger': true,
    };
  });

  addHero() {
    console.log('Nombre: ' + this.name() + ' Poder: ' + this.power());
    if (!this.name() || !this.power() || this.power() <= 0) {
      return;
    }

    const newHero = {
      id: this.characters().length + 1,
      name: this.name(),
      power: this.power(),
    };

    this.characters.update((list) => [...list, newHero]);
    this.resetField();
  }

  resetField() {
    this.name.set('');
    this.power.set(0);
  }
}
