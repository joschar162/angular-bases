import {
  ChangeDetectionStrategy,
  Component,
  output,
  signal,
} from '@angular/core';
import { Character } from '../../../interfaces/character.interfaces';

@Component({
  selector: 'dragonball-hero-add',
  imports: [],
  templateUrl: './hero-add.component.html',
  styleUrl: './hero-add.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroAddComponent {
  name = signal('');
  power = signal(0);

  //
  newHero = output<Character>();

  addHero() {
    console.log('Nombre: ' + this.name() + 'Poder: ' + this.power());
    if (!this.name() || !this.power() || this.power() <= 0) {
      return;
    }

    const newHero: Character = {
      id: 1,
      name: this.name(),
      power: this.power(),
    };

    // this.characters.update((list) => [...list, newHero]);

    this.newHero.emit(newHero);
    this.resetField();
  }

  resetField() {
    this.name.set('');
    this.power.set(0);
  }
}
