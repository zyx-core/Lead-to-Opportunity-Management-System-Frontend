import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubmitLead } from './submit-lead';

describe('SubmitLead', () => {
  let component: SubmitLead;
  let fixture: ComponentFixture<SubmitLead>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubmitLead],
    }).compileComponents();

    fixture = TestBed.createComponent(SubmitLead);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
