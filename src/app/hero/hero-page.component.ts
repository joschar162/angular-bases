

import { UpperCasePipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-hero',
  imports: [UpperCasePipe],
  templateUrl: './hero-page.component.html',
  styleUrl: './hero-page.component.css'
})
export class HeroPageComponent {
  name = signal('Iroman');
  age = signal(45);

  heroDescription=computed(()=>{
    const description= `${this.name()} - ${this.age()}`;
    return description;

  })

  capitalizedName= computed(()=>{
    return this.name().toUpperCase()
  });

  getNameCapitalize() {

    return this.name().toUpperCase();
  }

  // getHeroDescription() {

  //   return `${this.name()} - ${this.age()}`;
  // }
  changeHero() {

    this.name.set('Spiderman')
    this.age.set(45)

  }
  resetForm() {
    this.name.set('Iroman')
    this.age.set(45)
  }
  changeAge() {
    this.age.set(60);
  }

}
