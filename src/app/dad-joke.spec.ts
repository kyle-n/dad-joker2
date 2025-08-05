import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { DadJoke } from './dad-joke';

describe('DadJoke', () => {
  let service: DadJoke;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection()]
    });
    service = TestBed.inject(DadJoke);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
