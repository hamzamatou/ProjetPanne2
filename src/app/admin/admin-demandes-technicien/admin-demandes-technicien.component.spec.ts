import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminDemandesTechnicienComponent } from './admin-demandes-technicien.component';

describe('AdminDemandesTechnicienComponent', () => {
  let component: AdminDemandesTechnicienComponent;
  let fixture: ComponentFixture<AdminDemandesTechnicienComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminDemandesTechnicienComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminDemandesTechnicienComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
