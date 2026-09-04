import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvitationLanding } from './invitation-landing';

describe('InvitationLanding', () => {
  let component: InvitationLanding;
  let fixture: ComponentFixture<InvitationLanding>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InvitationLanding]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InvitationLanding);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
