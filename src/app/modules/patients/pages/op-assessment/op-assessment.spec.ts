import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpAssessment } from './op-assessment';

describe('OpAssessment', () => {
  let component: OpAssessment;
  let fixture: ComponentFixture<OpAssessment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OpAssessment],
    }).compileComponents();

    fixture = TestBed.createComponent(OpAssessment);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
