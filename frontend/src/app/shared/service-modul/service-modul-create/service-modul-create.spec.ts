import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceModulCreate } from './service-modul-create';

describe('ServiceModulCreate', () => {
  let component: ServiceModulCreate;
  let fixture: ComponentFixture<ServiceModulCreate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceModulCreate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServiceModulCreate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
