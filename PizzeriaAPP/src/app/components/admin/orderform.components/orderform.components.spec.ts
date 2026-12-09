import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderformComponents } from './orderform.components';

describe('OrderformComponents', () => {
  let component: OrderformComponents;
  let fixture: ComponentFixture<OrderformComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderformComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(OrderformComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
