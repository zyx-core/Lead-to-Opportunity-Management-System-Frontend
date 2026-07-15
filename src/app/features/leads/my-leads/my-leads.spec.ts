import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyLeadsComponent } from './my-leads';

describe('MyLeadsComponent', () => {
  let component: MyLeadsComponent;
  let fixture: ComponentFixture<MyLeadsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyLeadsComponent],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(MyLeadsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
