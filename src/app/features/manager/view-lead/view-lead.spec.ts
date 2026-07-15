import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewLead } from './view-lead';

describe('ViewLead', () => {
  let component: ViewLead;
  let fixture: ComponentFixture<ViewLead>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewLead],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewLead);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
