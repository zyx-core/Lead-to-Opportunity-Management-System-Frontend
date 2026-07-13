import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManagerLeads } from './manager-leads';

describe('ManagerLeads', () => {
  let component: ManagerLeads;
  let fixture: ComponentFixture<ManagerLeads>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManagerLeads],
    }).compileComponents();

    fixture = TestBed.createComponent(ManagerLeads);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
