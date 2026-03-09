import { Component } from '@angular/core';
import { UpperCasePipe, NgFor,NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <-- NgModel lives here two way binding
import { HEROES } from '../mock-heroes';
import { HeroDetail } from '../hero-detail/hero-detail';

export interface Hero {
  id: number;
  name: string;
}
@Component({
  selector: 'app-heroes',
  imports: [UpperCasePipe, FormsModule, NgFor,NgIf,HeroDetail],
  templateUrl: './heroes.html',
  styleUrl: './heroes.css',
})

export class Heroes {
  hero: Hero = {
    id: 1,
    name: 'Windstorm'
  };

  heroes = HEROES;

  selectedHero?: Hero;
  onSelect(hero: Hero): void {
    this.selectedHero = hero;
  }
}
