import { Component } from '@angular/core';
import { FilterComponent } from '../../shared/filter.component/filter.component';
import { PizzalistComponent } from '../pizzalist.component/pizzalist.component';
import { CartComponent } from '../cart.component/cart.component';

@Component({
  selector: 'app-home.component',
  imports: [FilterComponent, PizzalistComponent, CartComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {}
