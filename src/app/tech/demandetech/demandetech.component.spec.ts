import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DemandetechComponent } from './demandetech.component';

describe('DemandetechComponent', () => {
  let component: DemandetechComponent;
  let fixture: ComponentFixture<DemandetechComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DemandetechComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DemandetechComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
