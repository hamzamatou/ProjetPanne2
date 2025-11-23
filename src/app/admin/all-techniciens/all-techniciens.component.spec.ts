import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllTechniciensComponent } from './all-techniciens.component';

describe('AllTechniciensComponent', () => {
  let component: AllTechniciensComponent;
  let fixture: ComponentFixture<AllTechniciensComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllTechniciensComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AllTechniciensComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
