import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceModulEdit } from './service-modul-edit';

describe('ServiceModulEdit', () => {
  let component: ServiceModulEdit;
  let fixture: ComponentFixture<ServiceModulEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceModulEdit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServiceModulEdit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
