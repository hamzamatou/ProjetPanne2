import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InterventionAttenteComponent } from './intervention-attente.component';

describe('InterventionAttenteComponent', () => {
  let component: InterventionAttenteComponent;
  let fixture: ComponentFixture<InterventionAttenteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InterventionAttenteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InterventionAttenteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
