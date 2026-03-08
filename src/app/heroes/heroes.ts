import { Component } from '@angular/core';
import { UpperCasePipe, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <-- NgModel lives here two way binding



export interface Hero {
  id: number;
  name: string;
}
@Component({
  selector: 'app-heroes',
  imports: [UpperCasePipe,FormsModule],
  templateUrl: './heroes.html',
  styleUrl: './heroes.css',
})

export class Heroes {
  hero: Hero = {
    id: 1,
    name: 'Windstorm'
  };
}
