import { Component, computed, inject, signal } from '@angular/core';
import { CharacterListComponent } from '../../components/dragonball/character-list/character-list.component';
import { HeroAddComponent } from '../../components/dragonball/hero-add/hero-add.component';
import { Character } from '../../interfaces/character.interfaces';
import { DragonballService } from '../../service/dragonball.service';
// interface Character {
//   id: number;
//   name: string;
//   power: number;
// }
@Component({
  selector: 'app-dragonball-super',
  imports: [CharacterListComponent, HeroAddComponent],
  templateUrl: './dragonball-super-page.component.html',
  styleUrl: './dragonball-super-page.component.css',
})
export class DragonballSuperPageComponent {
  public dragonballService = inject(DragonballService);
}
