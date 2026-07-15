import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignManagerComponent } from './assign-manager';

describe('AssignManagerComponent', () => {
  let component: AssignManagerComponent;
  let fixture: ComponentFixture<AssignManagerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssignManagerComponent],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(AssignManagerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
