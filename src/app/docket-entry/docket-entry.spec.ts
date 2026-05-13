import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocketEntry } from './docket-entry';

describe('DocketEntry', () => {
  let component: DocketEntry;
  let fixture: ComponentFixture<DocketEntry>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocketEntry],
    }).compileComponents();

    fixture = TestBed.createComponent(DocketEntry);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
