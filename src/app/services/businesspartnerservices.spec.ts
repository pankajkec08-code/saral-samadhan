import { TestBed } from '@angular/core/testing';

import { Businesspartnerservices } from './businesspartnerservices';

describe('Businesspartnerservices', () => {
  let service: Businesspartnerservices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Businesspartnerservices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
