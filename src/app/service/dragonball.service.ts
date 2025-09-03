import { effect, Injectable, signal } from '@angular/core';
import { Character } from '../interfaces/character.interfaces';

@Injectable({
  providedIn: 'root',
})
export class DragonballService {
  characters = signal<Character[]>(loadFromLocalStorage());

  saveToLocalStorage = effect(() => {
    // Guardar en localStorage cada vez que cambia la lista de personajes
    localStorage.setItem('characters', JSON.stringify(this.characters()));
  });

  //leer desde localStorage

  addHero(character: Character) {
    this.characters.update((list) => [...list, character]);
  }
}

const loadFromLocalStorage = (): Character[] => {
  const characters = localStorage.getItem('characters');

  return characters ? JSON.parse(characters) : [];
};
