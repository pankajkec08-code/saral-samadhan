import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BusinessPartner } from './business-partner';

describe('BusinessPartner', () => {
  let component: BusinessPartner;
  let fixture: ComponentFixture<BusinessPartner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BusinessPartner],
    }).compileComponents();

    fixture = TestBed.createComponent(BusinessPartner);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
