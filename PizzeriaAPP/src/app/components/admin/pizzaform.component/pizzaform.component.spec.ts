import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PizzaformComponent } from './pizzaform.component';

describe('PizzaformComponent', () => {
  let component: PizzaformComponent;
  let fixture: ComponentFixture<PizzaformComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PizzaformComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PizzaformComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
