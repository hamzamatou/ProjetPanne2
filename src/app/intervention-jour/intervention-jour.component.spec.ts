import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InterventionJourComponent } from './intervention-jour.component';

describe('InterventionJourComponent', () => {
  let component: InterventionJourComponent;
  let fixture: ComponentFixture<InterventionJourComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InterventionJourComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InterventionJourComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
