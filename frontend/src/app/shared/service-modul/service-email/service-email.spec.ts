import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceEmail } from './service-email';

describe('ServiceEmail', () => {
  let component: ServiceEmail;
  let fixture: ComponentFixture<ServiceEmail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceEmail]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServiceEmail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
