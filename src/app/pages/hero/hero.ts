import { Component, computed, signal } from "@angular/core";
import { UpperCasePipe } from "@angular/common";

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrls: ['./hero.css'],
  imports: [UpperCasePipe]
})

export class HeroPage {
  name = signal('Ironman');
  age = signal(45);

  heroDescription = computed( () => `${this.name()} is ${this.age()} years old.` );

  getHeroDescription() {
    return `${this.name()} is ${this.age()} years old.`;
  }

  changeHero() {
    this.name.set('Spiderman');
    this.age.set(22);
  }
  resetForm() {
    this.name.set('Ironman');
    this.age.set(45);
  }
  chageAge() {
    this.age.set( 60 );
  }

  // toUpperCase() {
  //   this.name.update( current => current.toUpperCase() );
  // }
  capitalizedName = computed( () => this.name().toUpperCase() );
}