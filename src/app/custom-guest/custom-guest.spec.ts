import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { CustomGuest } from './custom-guest';

describe('CustomGuest', () => {
  let component: CustomGuest;
  let fixture: ComponentFixture<CustomGuest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomGuest],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustomGuest);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
