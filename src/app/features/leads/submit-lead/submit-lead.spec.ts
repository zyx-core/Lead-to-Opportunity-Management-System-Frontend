import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubmitLeadComponent } from './submit-lead';

describe('SubmitLeadComponent', () => {
  let component: SubmitLeadComponent;
  let fixture: ComponentFixture<SubmitLeadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubmitLeadComponent],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(SubmitLeadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
