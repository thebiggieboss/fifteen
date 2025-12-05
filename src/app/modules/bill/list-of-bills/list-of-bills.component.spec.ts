import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListOfBillsComponent } from './list-of-bills.component';

describe('ListOfBillsComponent', () => {
  let component: ListOfBillsComponent;
  let fixture: ComponentFixture<ListOfBillsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListOfBillsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListOfBillsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
