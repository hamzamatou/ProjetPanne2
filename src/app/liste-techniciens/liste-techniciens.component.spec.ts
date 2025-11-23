import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeTechniciensComponent } from './liste-techniciens.component';

describe('ListeTechniciensComponent', () => {
  let component: ListeTechniciensComponent;
  let fixture: ComponentFixture<ListeTechniciensComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeTechniciensComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListeTechniciensComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
