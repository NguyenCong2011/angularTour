import { Component, OnInit } from '@angular/core';
import { Hero } from '../heroes/heroes';
import { HeroService } from '../hero';
import { NgFor } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Messages } from '../messages/messages';
import { HeroSearchComponent } from '../hero-search/hero-search';





@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrls: [ './dashboard.css' ],
  imports: [NgFor, RouterOutlet, RouterLink, HeroSearchComponent,Messages]
})
export class DashboardComponent implements OnInit {
  heroes: Hero[] = [];

  constructor(private heroService: HeroService) { }

  ngOnInit(): void {
    this.getHeroes();
  }

  getHeroes(): void {
    this.heroService.getHeroes()
      .subscribe(heroes => this.heroes = heroes.slice(1, 5));
  }
}