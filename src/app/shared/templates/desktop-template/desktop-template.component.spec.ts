import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DesktopTemplateComponent } from './desktop-template.component';

describe('DesktopTemplateComponent', () => {
  let component: DesktopTemplateComponent;
  let fixture: ComponentFixture<DesktopTemplateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DesktopTemplateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DesktopTemplateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
