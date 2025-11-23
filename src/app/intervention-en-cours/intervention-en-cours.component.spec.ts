import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InterventionEnCoursComponent } from './intervention-en-cours.component';

describe('InterventionEnCoursComponent', () => {
  let component: InterventionEnCoursComponent;
  let fixture: ComponentFixture<InterventionEnCoursComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InterventionEnCoursComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InterventionEnCoursComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
