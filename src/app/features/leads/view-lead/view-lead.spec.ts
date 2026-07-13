import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewLead } from './view-lead';

describe('ViewLead', () => {
  let component: ViewLead;
  let fixture: ComponentFixture<ViewLead>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewLead],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewLead);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
