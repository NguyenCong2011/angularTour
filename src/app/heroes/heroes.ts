import { Component } from '@angular/core';
import { UpperCasePipe, NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <-- NgModel lives here two way binding
import { HeroDetail } from '../hero-detail/hero-detail';
import { HeroService } from '../hero';
import { MessageService } from '../message';

export interface Hero {
  id: number;
  name: string;
}
@Component({
  selector: 'app-heroes',
  imports: [UpperCasePipe, FormsModule, NgFor, NgIf, HeroDetail],
  templateUrl: './heroes.html',
  styleUrl: './heroes.css',
})

export class Heroes {
  hero: Hero = {
    id: 1,
    name: 'Windstorm'
  };


  heroes: Hero[] = [];

  constructor(private heroService: HeroService, private messageService: MessageService) { }

  ngOnInit(): void {
    this.getHeroes();
  }

  getHeroes(): void {
    this.heroService.getHeroes()
      .subscribe(heroes => this.heroes = heroes);
  }
  selectedHero?: Hero;

  onSelect(hero: Hero): void {
    this.selectedHero = hero;
    this.messageService.add(`HeroesComponent: Selected hero id=${hero.id}`);
  }
}
