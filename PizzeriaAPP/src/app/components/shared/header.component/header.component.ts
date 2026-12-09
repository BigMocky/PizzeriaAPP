import { Component } from '@angular/core';
import { HeroComponent } from '../hero.component/hero.component';
import { NavbarComponent } from '../navbar.component/navbar.component';

@Component({
  selector: 'app-header',
  imports: [NavbarComponent, HeroComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {}
