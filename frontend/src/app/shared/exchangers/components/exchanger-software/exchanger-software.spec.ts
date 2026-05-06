import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExchangerSoftware } from './exchanger-software';

describe('ExchangerSoftware', () => {
  let component: ExchangerSoftware;
  let fixture: ComponentFixture<ExchangerSoftware>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExchangerSoftware]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExchangerSoftware);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
