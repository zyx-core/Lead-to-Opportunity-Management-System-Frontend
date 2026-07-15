import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewLeadComponent } from './view-lead';

describe('ViewLeadComponent', () => {
  let component: ViewLeadComponent;
  let fixture: ComponentFixture<ViewLeadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewLeadComponent],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewLeadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
