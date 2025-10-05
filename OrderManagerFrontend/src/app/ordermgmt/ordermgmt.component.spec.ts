import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderComponent } from './ordermgmt.component'; // Renombrado

describe('OrderComponent', () => { // Renombrado
  let component: OrderComponent;
  let fixture: ComponentFixture<OrderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});