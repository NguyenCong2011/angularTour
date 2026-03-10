import { Injectable } from '@angular/core';
import { Hero } from './heroes/heroes';
import { HEROES } from './mock-heroes';
import { Observable, of } from 'rxjs';
import { MessageService } from './message';

@Injectable({
  providedIn: 'root',
})
export class HeroService {
  constructor(private messageService: MessageService) { }

  // 
  // cho Observable vào để giúp cho ko bị lỗi khi dữ liệu ko thể get asynchronously
  getHeroes(): Observable<Hero[]> {
    const heroes = of(HEROES);
    this.messageService.add('HeroService: fetched heroes');
    return heroes;
  }
}
