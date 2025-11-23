import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreercomptetechComponent } from './creercomptetech.component';

describe('CreercomptetechComponent', () => {
  let component: CreercomptetechComponent;
  let fixture: ComponentFixture<CreercomptetechComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreercomptetechComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreercomptetechComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
