import { Routes } from '@angular/router';
import { HeroesComponent } from './heroes/heroes';
import { DashboardComponent } from './dashboard/dashboard';
import { HeroDetailComponent } from './hero-detail/hero-detail';
import { Login } from './login/login';


export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'heroes', component: HeroesComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'detail/:id', component: HeroDetailComponent },
  { path: 'login', component: Login }

];