import { TestBed } from '@angular/core/testing';

import { SubirImagen } from './subir-imagen';

describe('SubirImagen', () => {
  let service: SubirImagen;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SubirImagen);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
