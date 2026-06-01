import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabRegistration } from './lab-registration';

describe('LabRegistration', () => {
  let component: LabRegistration;
  let fixture: ComponentFixture<LabRegistration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LabRegistration],
    }).compileComponents();

    fixture = TestBed.createComponent(LabRegistration);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
