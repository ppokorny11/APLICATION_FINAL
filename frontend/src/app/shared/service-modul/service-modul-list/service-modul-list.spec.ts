import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceModulList } from './service-modul-list';

describe('ServiceModulList', () => {
  let component: ServiceModulList;
  let fixture: ComponentFixture<ServiceModulList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceModulList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServiceModulList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
