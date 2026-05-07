import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfirmOnline } from './confirm-online';

describe('ConfirmOnline', () => {
  let component: ConfirmOnline;
  let fixture: ComponentFixture<ConfirmOnline>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfirmOnline]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConfirmOnline);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
